import * as core from '../../core';
import { CallDetailV3Status, callDetailV3Status } from './CallDetailV3Status';
import { CallDetailV3Direction, callDetailV3Direction } from './CallDetailV3Direction';
import { CallDetailV3AnsweredBy, callDetailV3AnsweredBy } from './CallDetailV3AnsweredBy';
import {
  CallDetailV3Recording,
  callDetailV3Recording,
  callDetailV3RecordingRequest,
  callDetailV3RecordingResponse,
} from './CallDetailV3Recording';
import {
  CallDetailV3Hangup,
  callDetailV3Hangup,
  callDetailV3HangupRequest,
  callDetailV3HangupResponse,
} from './CallDetailV3Hangup';
import {
  CallDetailV3Transfer,
  callDetailV3Transfer,
  callDetailV3TransferRequest,
  callDetailV3TransferResponse,
} from './CallDetailV3Transfer';
import {
  CallDetailV3CallerAccess,
  callDetailV3CallerAccess,
  callDetailV3CallerAccessRequest,
  callDetailV3CallerAccessResponse,
} from './CallDetailV3CallerAccess';
import {
  CallDetailV3TransfersItem,
  callDetailV3TransfersItem,
  callDetailV3TransfersItemRequest,
  callDetailV3TransfersItemResponse,
} from './CallDetailV3TransfersItem';
import { CallV3, callV3, callV3Request, callV3Response } from './CallV3';
import { CallDetailV3Transfers } from './CallDetailV3Transfers';
import { CallDetailV3HangupSource } from './CallDetailV3HangupSource';
import { CallDetailV3TransferStatus } from './CallDetailV3TransferStatus';

export interface CallDetailV3 extends Omit<CallV3, 'recording' | 'hangup' | 'transfer'> {
  /** 통화가 어떻게 끝났는지를 크게 나눈 값입니다. 왜 끝났는지는 `hangup.cause` 로 보세요. 새 값이 추가될 수 있습니다.

진행 중: `queued`(발신 대기), `ringing`(연결 전 진행), `in_progress`(통화 중).
종료: `completed`(받은 통화가 끝남. 받은 뒤 웹훅 오류 등으로 끝난 통화 포함), `no_answer`(받지 않음), `busy`(통화 중이거나 동시통화 한도 초과), `rejected`(거절), `canceled`(받기 전에 건 쪽이 끊음), `failed`(연결하지 못함).
`awaiting_caller`(고객이 걸어 오기를 기다림)와 `expired`(기한까지 걸어 오지 않음)는 통화 하나를 조회할 때만 나옵니다. */
  status: CallDetailV3Status;
  /** 통화 방향입니다. `inbound`(받은 통화), `outbound`(건 통화). */
  direction: CallDetailV3Direction;
  /** 자동응답 감지 결과입니다. 새 값이 추가될 수 있습니다. */
  answeredBy: CallDetailV3AnsweredBy | null;
  recording: CallDetailV3Recording;
  /** 종료 정보입니다. 진행 중이거나 기록이 없으면 null 입니다. */
  hangup: CallDetailV3Hangup | null;
  /** 대표 전환 결과입니다. 전환이 없었거나 끝나지 않았으면 null 입니다. */
  transfer: CallDetailV3Transfer | null;
  /** `status` 가 `awaiting_caller` 일 때만 값이 있습니다. */
  callerAccess: CallDetailV3CallerAccess | null;
  /** 「내 번호」 발신이 시작되지 못하고 `failed` 로 끝난 이유입니다. 통화 걸기 API의 오류 `code` 를 소문자로 바꾼 값입니다. 발신이 시작된 통화는 null 입니다. */
  failureCode: string | null;
  /** 전환 시도 전체입니다. 순서대로이며 전환이 없었으면 빈 배열입니다. */
  transfers: CallDetailV3TransfersItem[];
}

export namespace CallDetailV3 {
  export type Status = CallDetailV3Status;
  export const Status = CallDetailV3Status;
  export type Direction = CallDetailV3Direction;
  export const Direction = CallDetailV3Direction;
  export type AnsweredBy = CallDetailV3AnsweredBy;
  export const AnsweredBy = CallDetailV3AnsweredBy;
  export interface Recording {
    enabled: CallDetailV3Recording['enabled'];
    path: CallDetailV3Recording['path'];
  }
  export interface Hangup {
    cause: CallDetailV3Hangup['cause'];
    source: CallDetailV3Hangup['source'];
    q850Code: CallDetailV3Hangup['q850Code'];
    sipCode: CallDetailV3Hangup['sipCode'];
  }
  export namespace Hangup {
    export type Source = CallDetailV3HangupSource;
    export const Source = CallDetailV3HangupSource;
  }
  export interface Transfer {
    to: CallDetailV3Transfer['to'];
    status: CallDetailV3Transfer['status'];
    durationSeconds: CallDetailV3Transfer['durationSeconds'];
    q850Code: CallDetailV3Transfer['q850Code'];
    sipCode: CallDetailV3Transfer['sipCode'];
    reasonText: CallDetailV3Transfer['reasonText'];
  }
  export namespace Transfer {
    export type Status = CallDetailV3TransferStatus;
    export const Status = CallDetailV3TransferStatus;
  }
  export interface CallerAccess {
    phoneNumber: CallDetailV3CallerAccess['phoneNumber'];
    dialUri: CallDetailV3CallerAccess['dialUri'];
    expiresAt: CallDetailV3CallerAccess['expiresAt'];
  }
  export type Transfers = CallDetailV3Transfers;
  export namespace Transfers {
    export type Item = CallDetailV3TransfersItem;
  }
}

/**
 * Cast schema for the CallDetailV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callDetailV3 = core.cast.identity<CallDetailV3>();

/**
 * Cast schema for mapping API responses to the CallDetailV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callDetailV3Response = core.cast.object(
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
      'callerAccess',
      'failureCode',
      'transfers',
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
          : callDetailV3RecordingResponse.parse(raw['recording']),
      hangup:
        raw['hangup'] == null ? raw['hangup'] : callDetailV3HangupResponse.parse(raw['hangup']),
      transfer:
        raw['transfer'] == null
          ? raw['transfer']
          : callDetailV3TransferResponse.parse(raw['transfer']),
      callerAccess:
        raw['callerAccess'] == null
          ? raw['callerAccess']
          : callDetailV3CallerAccessResponse.parse(raw['callerAccess']),
      failureCode: raw['failureCode'],
      transfers: Array.isArray(raw['transfers'])
        ? (raw['transfers'] as any[]).map((v: any) =>
            v == null ? v : callDetailV3TransfersItemResponse.parse(v),
          )
        : (raw['transfers'] as any),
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
    'callerAccess',
    'failureCode',
    'transfers',
  ],
);

/**
 * Cast schema for mapping the CallDetailV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callDetailV3Request = core.cast.object(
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
          : callDetailV3RecordingRequest.parse(raw['recording']),
      hangup:
        raw['hangup'] == null ? raw['hangup'] : callDetailV3HangupRequest.parse(raw['hangup']),
      transfer:
        raw['transfer'] == null
          ? raw['transfer']
          : callDetailV3TransferRequest.parse(raw['transfer']),
      callerAccess:
        raw['callerAccess'] == null
          ? raw['callerAccess']
          : callDetailV3CallerAccessRequest.parse(raw['callerAccess']),
      failureCode: raw['failureCode'],
      transfers: Array.isArray(raw['transfers'])
        ? (raw['transfers'] as any[]).map((v: any) =>
            v == null ? v : callDetailV3TransfersItemRequest.parse(v),
          )
        : (raw['transfers'] as any),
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
    'callerAccess',
    'failureCode',
    'transfers',
  ],
);
