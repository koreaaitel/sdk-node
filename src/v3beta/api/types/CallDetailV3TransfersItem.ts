import * as core from '../../core';

export interface CallDetailV3TransfersItem {
  /** 몇 번째 전환인지입니다. 1부터 셉니다. */
  sequence: number;
  /** 전환한 상대입니다. 전화번호(E.164 형식)나 SIP 주소입니다. 기록이 없으면 `null`입니다. */
  to: string | null;
  /** 전환 방식입니다. 기록이 없으면 `null`입니다. 새 값이 추가될 수 있습니다.

- `blind`: 바로 연결
- `warm`: 상대에게 먼저 안내한 뒤 연결
- `refer`: SIP REFER로 바로 넘김
- `refer_attended`: SIP REFER로, 상대와 먼저 통화한 뒤 넘김 */
  mode: string | null;
  /** 전환한 상대의 종류입니다. 2026-07-10 이전 전환은 `null`입니다. 새 값이 추가될 수 있습니다.

- `pstn`: 전화번호
- `sip`: SIP 주소 */
  destinationType: string | null;
  /** 전환 상태입니다. 기록이 없으면 `null`입니다. 새 값이 추가될 수 있습니다.

**진행 중**
- `initiated`: 전환을 시작함
- `ringing`: 연결하는 중
- `connected`: 상대와 통화 중

**끝남**
- `completed`: 연결된 뒤 끝남
- `failed`: 연결하지 못함. 상대가 거절한 경우도 포함합니다.
- `no_answer`: 받지 않음
- `busy`: 상대가 통화 중
- `canceled`: 연결되기 전에 취소됨
- `interrupted`: 통화가 끝나 시스템이 전환을 정리함 */
  status: string | null;
  /** 전환을 시작한 시각입니다. 기록이 없으면 `null`입니다. */
  startedAt: string | null;
  /** 상대가 전화를 받은 시각입니다. 받지 않았으면 `null`입니다.

2026-10-13 이전 전환은 받았어도 `null`입니다. */
  answeredAt: string | null;
  /** 상대와 연결된 시각입니다. 연결되지 않았으면 `null`입니다.

- 상대에게 먼저 안내하는 전환은 안내가 끝난 뒤라 `answeredAt`보다 늦습니다.
- 2026-07-10 이전 전환은 연결됐어도 `null`입니다. */
  connectedAt: string | null;
  /** 전환이 끝난 시각입니다. 진행 중이면 `null`입니다. */
  endedAt: string | null;
  /** 상대가 받은 뒤 전환이 끝날 때까지의 시간(초)입니다. 연결되지 않았으면 `null`입니다.

요금은 `billableDurationSeconds`로 계산합니다. */
  durationSeconds: number | null;
  /** 상대가 받기를 기다리는 최대 시간(초)입니다. 2026-10-13 이전 전환은 `null`입니다. */
  timeoutSeconds: number | null;
  /** 요금이 나오는 전환인지입니다. 여러 번 전환해도 통화마다 하나만 `true`입니다. */
  billable: boolean;
  /** 요금을 계산하는 시간(초)입니다. 요금이 나오지 않는 전환은 `null`입니다. */
  billableDurationSeconds: number | null;
  /** 통신망이 알려 준 통화 종료 코드(Q.850)입니다. 기록이 없으면 `null`입니다. */
  q850Code: number | null;
  /** SIP 응답 코드입니다. 기록이 없으면 `null`입니다. */
  sipCode: number | null;
  /** 통신망이 보낸 설명 원문입니다. 형식이 정해져 있지 않으니 코드에서 비교하지 마세요. 없으면 `null`입니다. */
  reasonText: string | null;
}

/**
 * Cast schema for the CallDetailV3TransfersItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callDetailV3TransfersItem = core.cast.identity<CallDetailV3TransfersItem>();

/**
 * Cast schema for mapping API responses to the CallDetailV3TransfersItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callDetailV3TransfersItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'sequence',
      'to',
      'mode',
      'destinationType',
      'status',
      'startedAt',
      'answeredAt',
      'connectedAt',
      'endedAt',
      'durationSeconds',
      'timeoutSeconds',
      'billable',
      'billableDurationSeconds',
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
      sequence: raw['sequence'],
      to: raw['to'],
      mode: raw['mode'],
      destinationType: raw['destinationType'],
      status: raw['status'],
      startedAt: raw['startedAt'],
      answeredAt: raw['answeredAt'],
      connectedAt: raw['connectedAt'],
      endedAt: raw['endedAt'],
      durationSeconds: raw['durationSeconds'],
      timeoutSeconds: raw['timeoutSeconds'],
      billable: raw['billable'],
      billableDurationSeconds: raw['billableDurationSeconds'],
      q850Code: raw['q850Code'],
      sipCode: raw['sipCode'],
      reasonText: raw['reasonText'],
    };
  },
  [
    'sequence',
    'to',
    'mode',
    'destinationType',
    'status',
    'startedAt',
    'answeredAt',
    'connectedAt',
    'endedAt',
    'durationSeconds',
    'timeoutSeconds',
    'billable',
    'billableDurationSeconds',
    'q850Code',
    'sipCode',
    'reasonText',
  ],
);

/**
 * Cast schema for mapping the CallDetailV3TransfersItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callDetailV3TransfersItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      sequence: raw['sequence'],
      to: raw['to'],
      mode: raw['mode'],
      destinationType: raw['destinationType'],
      status: raw['status'],
      startedAt: raw['startedAt'],
      answeredAt: raw['answeredAt'],
      connectedAt: raw['connectedAt'],
      endedAt: raw['endedAt'],
      durationSeconds: raw['durationSeconds'],
      timeoutSeconds: raw['timeoutSeconds'],
      billable: raw['billable'],
      billableDurationSeconds: raw['billableDurationSeconds'],
      q850Code: raw['q850Code'],
      sipCode: raw['sipCode'],
      reasonText: raw['reasonText'],
    };
  },
  [
    'sequence',
    'to',
    'mode',
    'destinationType',
    'status',
    'startedAt',
    'answeredAt',
    'connectedAt',
    'endedAt',
    'durationSeconds',
    'timeoutSeconds',
    'billable',
    'billableDurationSeconds',
    'q850Code',
    'sipCode',
    'reasonText',
  ],
);
