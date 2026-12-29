import * as core from '../../core';

export interface CallDetailV3TransfersItem {
  /** 몇 번째 전환인지입니다. 1부터 셉니다. */
  sequence: number;
  /** 전환 대상입니다. 전화번호면 E.164 형식이고 `sip:` 주소일 수 있습니다. */
  to: string | null;
  /** 전환 방식입니다. `blind`(바로 넘김), `warm`(먼저 안내하고 연결), `refer`·`refer_attended`(SIP REFER). 새 값이 추가될 수 있습니다. */
  mode: string | null;
  /** 전환 대상의 종류입니다. `pstn`(전화번호) 또는 `sip`(SIP 주소)입니다. 2026-07-10 이전 전환은 null 입니다. 새 값이 추가될 수 있습니다. */
  destinationType: string | null;
  /** 전환 상태입니다. `interrupted` 는 통화가 끝나 시스템이 전환을 정리한 것입니다. 대상이 거절하면 `failed` 입니다. 새 값이 추가될 수 있습니다. */
  status: string | null;
  /** 전환을 시작한 시각입니다. */
  startedAt: string | null;
  /** 전환 대상이 전화를 받은 시각입니다. */
  answeredAt: string | null;
  /** 전환 대상과 상대가 연결된 시각입니다. */
  connectedAt: string | null;
  /** 전환한 통화가 끝난 시각입니다. */
  endedAt: string | null;
  /** 대상이 받은 뒤의 시간(초)입니다. 과금 시간이 아닙니다. */
  durationSeconds: number | null;
  /** 대상이 받기를 기다린 최대 시간(초)입니다. */
  timeoutSeconds: number | null;
  /** 과금하는 전환인지입니다. */
  billable: boolean;
  /** 과금하는 시간(초)입니다. */
  billableDurationSeconds: number | null;
  /** 전환한 통화의 Q.850 종료 코드입니다. */
  q850Code: number | null;
  /** 전환한 통화의 SIP 응답 코드입니다. */
  sipCode: number | null;
  /** 통신망 원본 설명입니다. 분기 조건으로 쓰지 마세요. */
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
