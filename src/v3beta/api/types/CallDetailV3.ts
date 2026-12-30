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
import { CallDetailV3RecordingStatus } from './CallDetailV3RecordingStatus';
import { CallDetailV3HangupSource } from './CallDetailV3HangupSource';
import { CallDetailV3TransferStatus } from './CallDetailV3TransferStatus';

export interface CallDetailV3 extends Omit<CallV3, 'recording' | 'hangup' | 'transfer'> {
  /** 통화 상태입니다. 끝난 이유는 `hangup.cause`에 더 자세히 있습니다. 새 값이 추가될 수 있습니다.

한번 끝난 상태는 바뀌지 않습니다.

**진행 중**
- `queued`: 발신을 기다리는 중
- `ringing`: 연결하는 중. 상대 전화가 실제로 울렸다는 뜻은 아닙니다.
- `in_progress`: 통화 중

**끝남**
- `completed`: 통화한 뒤 끝남. 통화 중에 웹훅 오류로 끊긴 통화도 포함합니다.
- `no_answer`: 받지 않음
- `busy`: 상대가 통화 중. 받은 통화에서는 동시통화 한도를 넘은 경우도 포함합니다.
- `rejected`: 거절함
- `canceled`: 받기 전에 건 쪽이 끊음
- `failed`: 연결하지 못함

**발신자가 먼저 걸어야 하는 통화**

아래 상태는 통화 하나를 조회할 때만 나옵니다. 시작하지 못해 `failed`가 된 통화도 같습니다. 발신자가 걸어 와 통화를 시작하면 같은 `callId`로 목록에도 나옵니다.
- `awaiting_caller`: 발신자가 접속번호로 걸어 오기를 기다리는 중
- `expired`: 정해진 시각까지 걸어 오지 않아 끝남 */
  status: CallDetailV3Status;
  /** 통화 방향입니다.

- `inbound`: 받은 통화
- `outbound`: 건 통화 */
  direction: CallDetailV3Direction;
  /** 사람이 받았는지 자동응답기가 받았는지입니다. 새 값이 추가될 수 있습니다.

- `human`: 사람
- `machine`: 자동응답기나 음성사서함
- `unknown`: 판단하지 못함
- `null`: 자동응답 감지를 켜지 않았거나 감지 결과가 없는 통화 */
  answeredBy: CallDetailV3AnsweredBy | null;
  /** 녹음 정보입니다. 파일은 `GET /v3/recordings/{callId}/content`로 받습니다. */
  recording: CallDetailV3Recording;
  /** 통화가 어떻게 끝났는지입니다. 진행 중이거나 기록이 없으면 `null`입니다. */
  hangup: CallDetailV3Hangup | null;
  /** 통화를 다른 곳으로 전환한 결과입니다. 전환하지 않았거나 전환이 아직 끝나지 않았으면 `null`입니다.

여러 번 전환했으면 성공한 전환을 주고, 모두 실패했으면 마지막 전환을 줍니다. 전체 기록은 통화 조회의 `transfers`에 있습니다. */
  transfer: CallDetailV3Transfer | null;
  /** 발신자가 먼저 걸어야 하는 통화의 접속 정보입니다. `status`가 `awaiting_caller`일 때만 값이 있고, 아니면 `null`입니다.

`from` 번호의 휴대전화로 접속번호에 전화하면 `to`로 연결합니다. */
  callerAccess: CallDetailV3CallerAccess | null;
  /** 발신자가 먼저 걸어야 하는 통화를 시작하지 못한 이유입니다. 새 값이 추가될 수 있습니다.

다른 통화는 `null`입니다. 시작한 뒤에 끝난 이유는 `hangup.cause`에 있습니다.

- `no_subscription`: 구독이 없음
- `plan_no_outbound`: 발신을 지원하지 않는 플랜
- `quota_exceeded`: 이번 달 발신 시간을 다 씀
- `account_restricted`: 발신이 제한된 계정
- `recipient_blocked`: 수신거부 명단에 있는 번호
- `international_not_enabled`: 해외 번호로 걸 수 없음
- `amd_addon_disabled`: 자동응답 감지 부가서비스가 꺼져 있음
- `call_token_invalid`: 발신자가 걸어 온 통화를 확인하지 못함
- `rate_limited`: 발신 한도를 넘음
- `service_unavailable`: 지금은 발신할 수 없음. 잠시 뒤 다시 거세요.
- `originate_failed`: 발신하지 못함
- `origination_failed`: 발신을 준비하다 오류가 남

여기에 없는 값은 통화 걸기 API의 오류 코드를 소문자로 바꾼 것입니다. */
  failureCode: string | null;
  /** 전환을 시도한 기록입니다. 시도한 순서대로 나옵니다. 전환하지 않았으면 빈 배열입니다. */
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
    status: CallDetailV3Recording['status'];
  }
  export namespace Recording {
    export type Status = CallDetailV3RecordingStatus;
    export const Status = CallDetailV3RecordingStatus;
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
