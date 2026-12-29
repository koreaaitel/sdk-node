import * as core from '../../core';
import {
  CallDetailV3TransferStatus,
  callDetailV3TransferStatus,
} from './CallDetailV3TransferStatus';

/**
 * 대표 전환 결과입니다. 전환이 없었거나 끝나지 않았으면 null 입니다.
 */
export interface CallDetailV3Transfer {
  /** 전환 대상입니다. 전화번호면 E.164 형식이고 `sip:` 주소일 수 있습니다. */
  to: string | null;
  /** 전환 결과입니다. `completed`(연결됨), `failed`(연결하지 못함), `no_answer`(받지 않음), `busy`(통화 중), `canceled`(연결 전에 취소). 새 값이 추가될 수 있습니다. */
  status: CallDetailV3TransferStatus;
  /** 대상이 받은 뒤의 시간(초)입니다. 과금 시간이 아닙니다. */
  durationSeconds: number | null;
  /** 전환한 통화의 Q.850 종료 코드입니다. */
  q850Code: number | null;
  /** 전환한 통화의 SIP 응답 코드입니다. */
  sipCode: number | null;
  /** 통신망 원본 설명입니다. 분기 조건으로 쓰지 마세요. */
  reasonText: string | null;
}

export namespace CallDetailV3Transfer {
  export type Status = CallDetailV3TransferStatus;
  export const Status = CallDetailV3TransferStatus;
}

/**
 * Cast schema for the CallDetailV3Transfer model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callDetailV3Transfer = core.cast.identity<CallDetailV3Transfer>();

/**
 * Cast schema for mapping API responses to the CallDetailV3Transfer application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callDetailV3TransferResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'to',
      'status',
      'durationSeconds',
      'q850Code',
      'sipCode',
      'reasonText',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      to: raw['to'],
      status: raw['status'],
      durationSeconds: raw['durationSeconds'],
      q850Code: raw['q850Code'],
      sipCode: raw['sipCode'],
      reasonText: raw['reasonText'],
    };
  },
  ['to', 'status', 'durationSeconds', 'q850Code', 'sipCode', 'reasonText'],
);

/**
 * Cast schema for mapping the CallDetailV3Transfer application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callDetailV3TransferRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      to: raw['to'],
      status: raw['status'],
      durationSeconds: raw['durationSeconds'],
      q850Code: raw['q850Code'],
      sipCode: raw['sipCode'],
      reasonText: raw['reasonText'],
    };
  },
  ['to', 'status', 'durationSeconds', 'q850Code', 'sipCode', 'reasonText'],
);
