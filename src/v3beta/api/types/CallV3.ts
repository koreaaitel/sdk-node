import * as core from '../../core';
import { CallV3Status, callV3Status } from './CallV3Status';
import { CallV3Direction, callV3Direction } from './CallV3Direction';
import { CallV3AnsweredBy, callV3AnsweredBy } from './CallV3AnsweredBy';
import {
  CallV3Recording,
  callV3Recording,
  callV3RecordingRequest,
  callV3RecordingResponse,
} from './CallV3Recording';
import {
  CallV3Hangup,
  callV3Hangup,
  callV3HangupRequest,
  callV3HangupResponse,
} from './CallV3Hangup';
import {
  CallV3Transfer,
  callV3Transfer,
  callV3TransferRequest,
  callV3TransferResponse,
} from './CallV3Transfer';
import { CallV3HangupSource } from './CallV3HangupSource';
import { CallV3TransferStatus } from './CallV3TransferStatus';

export interface CallV3 {
  /** 통화 ID입니다. */
  callId: string;
  /** 통화가 어떻게 끝났는지를 크게 나눈 값입니다. 왜 끝났는지는 `hangup.cause` 로 보세요. 새 값이 추가될 수 있습니다.

진행 중: `queued`(발신 대기), `ringing`(연결 전 진행), `in_progress`(통화 중).
종료: `completed`(받은 통화가 끝남. 받은 뒤 웹훅 오류 등으로 끝난 통화 포함), `no_answer`(받지 않음), `busy`(통화 중이거나 동시통화 한도 초과), `rejected`(거절), `canceled`(받기 전에 건 쪽이 끊음), `failed`(연결하지 못함).
`awaiting_caller`(고객이 걸어 오기를 기다림)와 `expired`(기한까지 걸어 오지 않음)는 통화 하나를 조회할 때만 나옵니다. */
  status: CallV3Status;
  /** 통화 방향입니다. `inbound`(받은 통화), `outbound`(건 통화). */
  direction: CallV3Direction;
  /** 발신번호입니다. E.164 형식입니다. 바꿀 수 없는 값은 받은 그대로 줍니다(`sip:` 주소, 번호를 숨긴 `anonymous`, 짧은 번호 등). */
  from: string;
  /** 수신번호입니다. E.164 형식입니다. 바꿀 수 없는 값은 받은 그대로 줍니다(`sip:` 주소, 번호를 숨긴 `anonymous`, 짧은 번호 등). */
  to: string;
  /** 공용 010으로 건 발신에서 실제로 표시된 번호입니다. E.164 형식입니다. */
  presentedFrom: string | null;
  /** 착신전환이나 대표번호로 들어온 통화에서 발신자가 원래 건 번호입니다. E.164 형식입니다. */
  forwardedFrom: string | null;
  /** 발신번호 표시제한 여부입니다. 발신 통화와 2026-09-29 이전 수신 통화는 null 입니다. */
  callerIdRestricted: boolean | null;
  /** 통화 기록이 만들어진 시각입니다. 벨이 울린 시각이 아닙니다. */
  startedAt: string;
  /** 전화를 받은 시각입니다. `status` 가 `completed` 면 이 값이 null 이어도 받은 통화입니다. */
  answeredAt: string | null;
  /** 통화가 끝난 시각입니다. */
  endedAt: string | null;
  /** 통화 시간(초)입니다. */
  durationSeconds: number | null;
  /** 자동응답 감지 결과입니다. 새 값이 추가될 수 있습니다. */
  answeredBy: CallV3AnsweredBy | null;
  /** 다른 통화에서 이어진 통화면 원 통화의 ID입니다. */
  parentCallId: string | null;
  /** 통화 배치로 건 통화면 배치 ID입니다. */
  batchId: string | null;
  recording: CallV3Recording;
  /** 종료 정보입니다. 진행 중이거나 기록이 없으면 null 입니다. */
  hangup: CallV3Hangup | null;
  /** 대표 전환 결과입니다. 전환이 없었거나 끝나지 않았으면 null 입니다. */
  transfer: CallV3Transfer | null;
}

export namespace CallV3 {
  export type Status = CallV3Status;
  export const Status = CallV3Status;
  export type Direction = CallV3Direction;
  export const Direction = CallV3Direction;
  export type AnsweredBy = CallV3AnsweredBy;
  export const AnsweredBy = CallV3AnsweredBy;
  export interface Recording {
    enabled: CallV3Recording['enabled'];
    path: CallV3Recording['path'];
  }
  export interface Hangup {
    cause: CallV3Hangup['cause'];
    source: CallV3Hangup['source'];
    q850Code: CallV3Hangup['q850Code'];
    sipCode: CallV3Hangup['sipCode'];
  }
  export namespace Hangup {
    export type Source = CallV3HangupSource;
    export const Source = CallV3HangupSource;
  }
  export interface Transfer {
    to: CallV3Transfer['to'];
    status: CallV3Transfer['status'];
    durationSeconds: CallV3Transfer['durationSeconds'];
    q850Code: CallV3Transfer['q850Code'];
    sipCode: CallV3Transfer['sipCode'];
    reasonText: CallV3Transfer['reasonText'];
  }
  export namespace Transfer {
    export type Status = CallV3TransferStatus;
    export const Status = CallV3TransferStatus;
  }
}

/**
 * Cast schema for the CallV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callV3 = core.cast.identity<CallV3>();

/**
 * Cast schema for mapping API responses to the CallV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'callId',
      'status',
      'direction',
      'from',
      'to',
      'presentedFrom',
      'forwardedFrom',
      'callerIdRestricted',
      'startedAt',
      'answeredAt',
      'endedAt',
      'durationSeconds',
      'answeredBy',
      'parentCallId',
      'batchId',
      'recording',
      'hangup',
      'transfer',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      callId: raw['callId'],
      status: raw['status'],
      direction: raw['direction'],
      from: raw['from'],
      to: raw['to'],
      presentedFrom: raw['presentedFrom'],
      forwardedFrom: raw['forwardedFrom'],
      callerIdRestricted: raw['callerIdRestricted'],
      startedAt: raw['startedAt'],
      answeredAt: raw['answeredAt'],
      endedAt: raw['endedAt'],
      durationSeconds: raw['durationSeconds'],
      answeredBy: raw['answeredBy'],
      parentCallId: raw['parentCallId'],
      batchId: raw['batchId'],
      recording:
        raw['recording'] == null
          ? raw['recording']
          : callV3RecordingResponse.parse(raw['recording']),
      hangup: raw['hangup'] == null ? raw['hangup'] : callV3HangupResponse.parse(raw['hangup']),
      transfer:
        raw['transfer'] == null ? raw['transfer'] : callV3TransferResponse.parse(raw['transfer']),
    };
  },
  [
    'callId',
    'status',
    'direction',
    'from',
    'to',
    'presentedFrom',
    'forwardedFrom',
    'callerIdRestricted',
    'startedAt',
    'answeredAt',
    'endedAt',
    'durationSeconds',
    'answeredBy',
    'parentCallId',
    'batchId',
    'recording',
    'hangup',
    'transfer',
  ],
);

/**
 * Cast schema for mapping the CallV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      callId: raw['callId'],
      status: raw['status'],
      direction: raw['direction'],
      from: raw['from'],
      to: raw['to'],
      presentedFrom: raw['presentedFrom'],
      forwardedFrom: raw['forwardedFrom'],
      callerIdRestricted: raw['callerIdRestricted'],
      startedAt: raw['startedAt'],
      answeredAt: raw['answeredAt'],
      endedAt: raw['endedAt'],
      durationSeconds: raw['durationSeconds'],
      answeredBy: raw['answeredBy'],
      parentCallId: raw['parentCallId'],
      batchId: raw['batchId'],
      recording:
        raw['recording'] == null
          ? raw['recording']
          : callV3RecordingRequest.parse(raw['recording']),
      hangup: raw['hangup'] == null ? raw['hangup'] : callV3HangupRequest.parse(raw['hangup']),
      transfer:
        raw['transfer'] == null ? raw['transfer'] : callV3TransferRequest.parse(raw['transfer']),
    };
  },
  [
    'callId',
    'status',
    'direction',
    'from',
    'to',
    'presentedFrom',
    'forwardedFrom',
    'callerIdRestricted',
    'startedAt',
    'answeredAt',
    'endedAt',
    'durationSeconds',
    'answeredBy',
    'parentCallId',
    'batchId',
    'recording',
    'hangup',
    'transfer',
  ],
);
