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
import { CallV3RecordingStatus } from './CallV3RecordingStatus';
import { CallV3HangupSource } from './CallV3HangupSource';
import { CallV3TransferStatus } from './CallV3TransferStatus';

export interface CallV3 {
  /** 통화 ID입니다. */
  callId: string;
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
  status: CallV3Status;
  /** 통화 방향입니다.

- `inbound`: 받은 통화
- `outbound`: 건 통화 */
  direction: CallV3Direction;
  /** 발신번호입니다. E.164 형식입니다. 예: `+821012345678`

바꿀 수 없는 값은 그대로 줍니다. SIP 주소(`sip:user@example.com`), 번호를 숨긴 통화(`anonymous`), 짧은 번호(`119`) 등입니다. */
  from: string;
  /** 수신번호입니다. E.164 형식입니다. 예: `+821012345678`

바꿀 수 없는 값은 그대로 줍니다. SIP 주소(`sip:user@example.com`), 번호를 숨긴 통화(`anonymous`), 짧은 번호(`119`) 등입니다. */
  to: string;
  /** 공용 010 번호로 건 통화에서 상대에게 표시된 번호입니다. 번호 형식은 `from`과 같습니다. 다른 통화는 `null`입니다. */
  presentedFrom: string | null;
  /** 발신자가 처음 건 번호입니다. 번호 형식은 `from`과 같습니다.

착신전환이나 대표번호를 거쳐 들어와 `to`와 다를 때만 값이 있습니다. 아니면 `null`입니다. */
  forwardedFrom: string | null;
  /** 발신자가 번호를 숨기고 걸었는지입니다. `true`면 숨긴 통화입니다.

건 통화와 2026-09-29 이전에 받은 통화는 `null`입니다. */
  callerIdRestricted: boolean | null;
  /** 통화 기록이 만들어진 시각입니다. 벨이 울린 시각과 다를 수 있습니다. */
  startedAt: string;
  /** 전화를 받은 시각입니다. 받지 않았으면 `null`입니다.

받았어도 기록이 없어 `null`인 통화가 있습니다. 이 값이 있거나 `status`가 `completed`면 받은 통화입니다. */
  answeredAt: string | null;
  /** 통화가 끝난 시각입니다. 진행 중이면 `null`입니다.

발신자가 먼저 걸어야 하는 통화는 시작하지 못하고 끝나도 `null`입니다. 끝났는지는 `status`로 판단하세요. */
  endedAt: string | null;
  /** 통화 시간(초)입니다. 진행 중이면 `null`이고, 받지 않은 통화도 `null`일 수 있습니다.

받은 통화인지는 이 값이 아니라 `status`와 `answeredAt`으로 판단하세요. */
  durationSeconds: number | null;
  /** 사람이 받았는지 자동응답기가 받았는지입니다. 새 값이 추가될 수 있습니다.

- `human`: 사람
- `machine`: 자동응답기나 음성사서함
- `unknown`: 판단하지 못함
- `null`: 자동응답 감지를 켜지 않았거나 감지 결과가 없는 통화 */
  answeredBy: CallV3AnsweredBy | null;
  /** 이 통화가 다른 통화에서 이어졌으면 원래 통화의 ID입니다. 아니면 `null`입니다.

통화를 다른 번호로 연결하거나, 같은 계정의 번호로 걸면 이어진 통화가 따로 생깁니다. */
  parentCallId: string | null;
  /** 통화 배치로 건 통화면 배치의 ID입니다. 아니면 `null`입니다. */
  batchId: string | null;
  /** 녹음 정보입니다. 파일은 `GET /v3/recordings/{callId}/content`로 받습니다. */
  recording: CallV3Recording;
  /** 통화가 어떻게 끝났는지입니다. 진행 중이거나 기록이 없으면 `null`입니다. */
  hangup: CallV3Hangup | null;
  /** 통화를 다른 곳으로 전환한 결과입니다. 전환하지 않았거나 전환이 아직 끝나지 않았으면 `null`입니다.

여러 번 전환했으면 성공한 전환을 주고, 모두 실패했으면 마지막 전환을 줍니다. 전체 기록은 통화 조회의 `transfers`에 있습니다. */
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
    status: CallV3Recording['status'];
  }
  export namespace Recording {
    export type Status = CallV3RecordingStatus;
    export const Status = CallV3RecordingStatus;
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
