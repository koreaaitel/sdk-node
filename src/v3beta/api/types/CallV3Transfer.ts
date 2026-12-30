import * as core from '../../core';
import { CallV3TransferStatus, callV3TransferStatus } from './CallV3TransferStatus';

/**
 * 통화를 다른 곳으로 전환한 결과입니다. 전환하지 않았거나 전환이 아직 끝나지 않았으면 `null`입니다.

여러 번 전환했으면 성공한 전환을 주고, 모두 실패했으면 마지막 전환을 줍니다. 전체 기록은 통화 조회의 `transfers`에 있습니다.
 */
export interface CallV3Transfer {
  /** 전환한 상대입니다. 전화번호(E.164 형식)나 SIP 주소입니다. 기록이 없으면 `null`입니다. */
  to: string | null;
  /** 전환 결과입니다. 새 값이 추가될 수 있습니다.

- `completed`: 연결됨
- `failed`: 연결하지 못함
- `no_answer`: 받지 않음
- `busy`: 상대가 통화 중
- `canceled`: 연결되기 전에 취소됨 */
  status: CallV3TransferStatus;
  /** 상대가 받은 뒤 전환이 끝날 때까지의 시간(초)입니다. 연결되지 않았으면 `null`입니다.

요금을 계산하는 시간과 다를 수 있습니다. */
  durationSeconds: number | null;
  /** 통신망이 알려 준 통화 종료 코드(Q.850)입니다. 기록이 없으면 `null`입니다. */
  q850Code: number | null;
  /** SIP 응답 코드입니다. 기록이 없으면 `null`입니다. */
  sipCode: number | null;
  /** 통신망이 보낸 설명 원문입니다. 형식이 정해져 있지 않으니 코드에서 비교하지 마세요. 없으면 `null`입니다. */
  reasonText: string | null;
}

export namespace CallV3Transfer {
  export type Status = CallV3TransferStatus;
  export const Status = CallV3TransferStatus;
}

/**
 * Cast schema for the CallV3Transfer model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callV3Transfer = core.cast.identity<CallV3Transfer>();

/**
 * Cast schema for mapping API responses to the CallV3Transfer application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callV3TransferResponse = core.cast.object(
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
 * Cast schema for mapping the CallV3Transfer application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callV3TransferRequest = core.cast.object(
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
