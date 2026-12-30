import { createServer, type IncomingHttpHeaders, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ConflictError, KAT } from '../src/index.js';

const FAX = {
  faxId: 'FX1',
  callId: 'CA1',
  direction: 'outbound',
  documentId: 'FD1',
  from: '07012345678',
  to: '0212345678',
  status: 'queued',
  pages: 0,
  partial: false,
  remoteStationId: null,
  failureReason: null,
  startedAt: '2026-12-30T00:00:00.000Z',
  completedAt: null,
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

function setup(...responses: Response[]) {
  const fetch = vi.fn<typeof globalThis.fetch>();
  for (const r of responses) fetch.mockResolvedValueOnce(r);
  const client = new KAT({
    apiKey: 'sk_test',
    accountId: 'AC1',
    baseURL: 'http://localhost:1',
    maxRetries: 1,
    fetch,
  });
  (client as unknown as { _sleep: () => Promise<void> })._sleep = async () => {};
  const body = (i: number) => JSON.parse(fetch.mock.calls[i][1]!.body as string);
  return { client, fetch, body };
}

describe('faxes', () => {
  it('문서를 multipart 로 올린다', async () => {
    const { client, fetch } = setup(
      json({ documentId: 'FD1', fileName: '견적서.pdf', pages: 3, createdAt: FAX.startedAt }, 201),
    );
    const doc = await client.faxes.uploadDocument({
      file: Buffer.from('%PDF-1.4'),
      filename: '견적서.pdf',
    });
    expect(doc).toMatchObject({ documentId: 'FD1', pages: 3 });
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe('http://localhost:1/v2/fax-documents');
    const file = (init!.body as FormData).get('file') as File;
    expect([file.name, file.type, await file.text()]).toEqual([
      '견적서.pdf',
      'application/pdf',
      '%PDF-1.4',
    ]);
    expect(init!.headers).not.toHaveProperty('Content-Type');
  });

  it('재시도는 같은 idempotencyKey 로, 새 호출은 새 값으로 보낸다', async () => {
    const { client, body } = setup(json({}, 503), json(FAX, 201), json(FAX, 201), json(FAX, 201));
    const input = { from: '07012345678', to: '0212345678', documentId: 'FD1' };
    expect((await client.faxes.send(input)).status).toBe('queued');
    await client.faxes.send(input);
    await client.faxes.send({ ...input, idempotencyKey: 'order-1' });
    expect(body(0).idempotencyKey).toBe(body(1).idempotencyKey);
    expect(body(2).idempotencyKey).not.toBe(body(0).idempotencyKey);
    expect(body(3)).toEqual({ ...input, idempotencyKey: 'order-1' });
  });

  it('다음 페이지까지 이어 읽고, 모르는 상태도 통과시킨다', async () => {
    const { client, fetch } = setup(
      json({ data: [FAX], nextCursor: 'c2' }),
      json({ data: [{ ...FAX, status: 'new-status' }], nextCursor: null }),
      json(FAX),
    );
    const statuses: string[] = [];
    for await (const fax of client.faxes.iter({ direction: 'outbound', limit: 1 }))
      statuses.push(fax.status);
    expect(statuses).toEqual(['queued', 'new-status']);
    expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
      'http://localhost:1/v2/faxes?direction=outbound&limit=1',
      'http://localhost:1/v2/faxes?direction=outbound&limit=1&cursor=c2',
    ]);
    expect((await client.faxes.get('FX1')).faxId).toBe('FX1');
  });

  it('번호에서 팩스도 받기를 켜고 끈다', async () => {
    const { client, body } = setup(json({ number: '07012345678', faxEnabled: false }));
    expect((await client.numbers.update('07012345678', { faxEnabled: false })).faxEnabled).toBe(
      false,
    );
    expect(body(0)).toEqual({ faxEnabled: false });
  });
});

describe('faxes.download', () => {
  const servers: Server[] = [];
  afterEach(() => servers.splice(0).forEach((s) => s.close()));
  const listen = async (handler: Parameters<typeof createServer>[1]) => {
    const server = createServer(handler!);
    servers.push(server);
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  };

  it('저장소로 넘어갈 때 API 키를 보내지 않는다', async () => {
    const seen: IncomingHttpHeaders[] = [];
    const storage = await listen((req, res) => {
      seen.push(req.headers);
      res.setHeader('Content-Type', 'application/pdf').end('%PDF-1.4');
    });
    const api = await listen((req, res) => {
      seen.push(req.headers);
      res.writeHead(302, { Location: `${storage}/doc.pdf` }).end();
    });
    const client = new KAT({ apiKey: 'sk_test', accountId: 'AC1', baseURL: api });
    const { data, contentType } = await client.faxes.download('FX1');
    expect([Buffer.from(data).toString(), contentType]).toEqual(['%PDF-1.4', 'application/pdf']);
    expect(seen.map((h) => h.authorization)).toEqual(['Bearer sk_test', undefined]);
  });

  it('아직 받는 중이면 ConflictError', async () => {
    const { client } = setup(
      json({ code: 'fax_not_ready' }, 409),
      json({ code: 'fax_not_ready' }, 409),
    );
    await expect(client.faxes.download('FX1')).rejects.toBeInstanceOf(ConflictError);
  });
});
