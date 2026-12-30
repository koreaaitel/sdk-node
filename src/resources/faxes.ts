import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { APIResource } from '../resource.js';
import { stripNotGiven } from '../util.js';

const PATH = '/v2/faxes';

const FaxDocumentSchema = z
  .object({
    documentId: z.string(),
    fileName: z.string(),
    pages: z.number(),
    createdAt: z.string(),
  })
  .passthrough();

// 상태·방향은 enum 으로 좁히지 않는다 — 서버가 값을 늘려도 목록 조회가 깨지지 않게.
const FaxSchema = z
  .object({
    faxId: z.string(),
    callId: z.string(),
    /** `'inbound'` = 받은 팩스, `'outbound'` = 보낸 팩스 */
    direction: z.string(),
    documentId: z.string().nullable(),
    from: z.string().nullable(),
    to: z.string(),
    /** 받은 팩스는 `receiving`·`received`·`failed`, 보낸 팩스는 `queued`·`sending`·`sent`·`failed` */
    status: z.string(),
    /** 실제로 주고받은 장수. 보낸 팩스는 이 장수만큼 요금이 붙습니다. */
    pages: z.number(),
    /** 도중에 끊겨 앞의 `pages` 장만 전달됐으면 `true` */
    partial: z.boolean(),
    remoteStationId: z.string().nullable(),
    failureReason: z.string().nullable(),
    startedAt: z.string(),
    completedAt: z.string().nullable(),
  })
  .passthrough();

const FaxPageSchema = z
  .object({ data: z.array(FaxSchema), nextCursor: z.string().nullable() })
  .passthrough();

/** 팩스로 보내려고 올린 문서. 90일 동안 여러 곳에 보낼 수 있습니다. */
export type FaxDocument = z.infer<typeof FaxDocumentSchema>;
export type Fax = z.infer<typeof FaxSchema>;
/** 더 있으면 `nextCursor` 를 다음 `list({ cursor })` 에 넘깁니다. */
export type FaxPage = z.infer<typeof FaxPageSchema>;

export interface FaxUploadParams {
  /** PDF. 10MB, 50장까지. */
  file: Blob | Uint8Array;
  /** 팩스 내역에 보일 파일 이름. */
  filename: string;
}

export interface FaxSendParams {
  /** 보내는 번호. 계정에 있는 070·지역번호·대표번호. */
  from: string;
  /** 받는 팩스 번호(국내). */
  to: string;
  /** `uploadDocument()` 응답의 `documentId`. */
  documentId: string;
  /**
   * 같은 값으로 다시 부르면 새로 보내지 않고 처음 보낸 팩스를 돌려줍니다.
   * 생략하면 호출마다 새 값을 넣어, SDK 가 자동으로 재시도해도 두 번 보내지 않습니다.
   */
  idempotencyKey?: string;
}

export interface FaxListParams {
  direction?: 'inbound' | 'outbound';
  /** 한 번에 받을 개수(1~100, 기본 20). */
  limit?: number;
  cursor?: string;
}

export interface FaxContent {
  /** PDF */
  data: ArrayBuffer;
  contentType: string;
}

interface RequestOptions {
  extraHeaders?: Record<string, string>;
  timeout?: number;
}

/**
 * 팩스. 유료 요금제에서 국내 팩스 번호로 PDF 를 보냅니다.
 *
 * ```ts
 * const document = await client.faxes.uploadDocument({
 *   file: await readFile('estimate.pdf'),
 *   filename: 'estimate.pdf',
 * });
 * const fax = await client.faxes.send({
 *   from: '07012345678',
 *   to: '0212345678',
 *   documentId: document.documentId,
 * });
 * ```
 */
export class Faxes extends APIResource {
  /** 보낼 PDF 를 올립니다. */
  uploadDocument(params: FaxUploadParams, options: RequestOptions = {}): Promise<FaxDocument> {
    const form = new FormData();
    form.append(
      'file',
      new Blob([params.file as BlobPart], { type: 'application/pdf' }),
      params.filename,
    );
    return this._client._post('/v2/fax-documents', {
      body: form,
      castTo: FaxDocumentSchema,
      ...options,
    });
  }

  /**
   * 올린 문서를 팩스 한 곳에 보냅니다. 상대가 받은 장마다 요금이 붙습니다.
   *
   * 응답은 접수된 상태(`queued`)입니다. 결과는 `get()` 이나 `fax.sent`·`fax.failed` 웹훅으로 확인합니다.
   */
  send(params: FaxSendParams, options: RequestOptions = {}): Promise<Fax> {
    return this._client._post(PATH, {
      body: {
        from: params.from,
        to: params.to,
        documentId: params.documentId,
        idempotencyKey: params.idempotencyKey ?? randomUUID(),
      },
      castTo: FaxSchema,
      ...options,
    });
  }

  /** 주고받은 팩스를 최신순으로 조회합니다. */
  list(params: FaxListParams = {}, options: RequestOptions = {}): Promise<FaxPage> {
    return this._client._get(PATH, {
      query: stripNotGiven({
        direction: params.direction,
        limit: params.limit,
        cursor: params.cursor,
      }),
      castTo: FaxPageSchema,
      ...options,
    });
  }

  /** 다음 페이지까지 이어서 하나씩 돌려줍니다. */
  async *iter(params: Omit<FaxListParams, 'cursor'> = {}): AsyncGenerator<Fax> {
    let cursor: string | undefined;
    do {
      const page = await this.list({ ...params, cursor });
      yield* page.data;
      cursor = page.nextCursor ?? undefined;
    } while (cursor);
  }

  /** 팩스 하나의 상태와 장수를 조회합니다. */
  get(faxId: string, options: RequestOptions = {}): Promise<Fax> {
    return this._client._get(`${PATH}/${encodeURIComponent(faxId)}`, {
      castTo: FaxSchema,
      ...options,
    });
  }

  /**
   * 팩스 문서(PDF)를 받습니다. 문서는 90일 동안 보관합니다.
   *
   * @throws ConflictError (409) — 아직 받는 중(`fax_not_ready`).
   * @throws NotFoundError (404) — 팩스가 없거나 문서가 지워짐(`fax_content_not_found`).
   */
  async download(faxId: string, options: RequestOptions = {}): Promise<FaxContent> {
    // 서버가 저장소 주소로 넘긴다. fetch 는 다른 곳으로 넘어갈 때 Authorization 을 뺀다.
    const response = await this._client._getRaw(
      `${PATH}/${encodeURIComponent(faxId)}/content`,
      options,
    );
    return {
      data: await response.arrayBuffer(),
      contentType: response.headers.get('content-type') ?? 'application/pdf',
    };
  }
}
