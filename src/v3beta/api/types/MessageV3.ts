import * as core from '../../core';
import { MessageV3Status, messageV3Status } from './MessageV3Status';
import { MessageV3Type, messageV3Type } from './MessageV3Type';
import { MessageV3Direction, messageV3Direction } from './MessageV3Direction';
import {
  MessageV3Text,
  messageV3Text,
  messageV3TextRequest,
  messageV3TextResponse,
} from './MessageV3Text';
import {
  MessageV3Alimtalk,
  messageV3Alimtalk,
  messageV3AlimtalkRequest,
  messageV3AlimtalkResponse,
} from './MessageV3Alimtalk';
import {
  MessageV3BrandMessage,
  messageV3BrandMessage,
  messageV3BrandMessageRequest,
  messageV3BrandMessageResponse,
} from './MessageV3BrandMessage';
import { MessageV3TextFormat } from './MessageV3TextFormat';
import { MessageV3TextMedia } from './MessageV3TextMedia';
import { MessageV3TextMediaItem } from './MessageV3TextMediaItem';

export interface MessageV3 {
  /** 메시지 ID입니다. */
  messageId: string;
  /** 메시지 상태입니다. 새 값이 추가될 수 있습니다.

- `queued`: 보내는 중이거나 결과를 기다리는 중. 72시간이 지나도 이 상태면 결과를 받지 못한 것입니다.
- `sent`: 보냄
- `failed`: 보내지 못함. 이유는 `failureCode`에 있습니다.
- `received`: 받은 메시지

**다시 보내도 되는지**
- `queued`와 `failureCode`가 `timeout`인 `failed`는 실제로 보냈을 수 있습니다. 나중에 `sent`로 바뀌기도 합니다.
- 실패한 알림톡은 문자로 대신 보냈을 수 있습니다. `fallbackMessageId`를 먼저 확인하세요. */
  status: MessageV3Status;
  /** 보내지 못한 이유입니다. `status`가 `failed`가 아니면 `null`입니다. 2026-11-04 이전에 실패한 문자도 `null`일 수 있습니다. 새 값이 추가될 수 있습니다.

**받는 쪽**
- `invalid_number`: 없거나 쓸 수 없는 번호. 가입하지 않았거나 정지된 번호도 포함합니다.
- `number_ported`: 다른 통신사로 옮긴 번호라 전달하지 못함
- `handset_off`: 전화기가 꺼져 있음
- `out_of_coverage`: 서비스 지역 밖
- `handset_storage_full`: 전화기에 저장 공간이 없음
- `recipient_opted_out`: 수신을 거부한 번호
- `spam_blocked`: 통신사가 스팸으로 막음

**카카오톡**
- `kakao_not_user`: 카카오톡을 쓰지 않는 번호
- `kakao_unreachable`: 최근 72시간 동안 카카오톡을 쓰지 않았거나 알림톡을 차단함
- `kakao_not_friend`: 채널을 추가하지 않은 사용자
- `kakao_template_mismatch`: 등록하지 않은 템플릿이거나, 내용이 템플릿과 다름
- `outside_sending_hours`: 보낼 수 있는 시간이 아님

**보내는 쪽**
- `invalid_sender`: 발신번호 형식이 틀림
- `sender_not_registered`: 통신사에 등록하지 않은 발신번호
- `sender_blocked`: 통신사가 막은 발신번호
- `service_not_permitted`: 이 번호로 보내거나 받을 권한이 없음
- `invalid_data`: 발송 데이터 오류
- `invalid_message`: 메시지 형식 오류
- `message_too_large`: 본문이나 첨부가 너무 큼
- `rate_limited`: 통신사의 전송 한도를 넘음

`직접 연결한 휴대전화나 SIM 장비로 보낸 문자`
- `device_rejected`: 장비가 보내지 못했다고 알림
- `device_unreachable`: 장비에 연결하지 못해 보내지 않음
- `submit_deadline_passed`: 30분 안에 장비로 넘기지 못해 보내지 않음
- `route_changed`: 번호에 연결된 장비가 바뀌어 보내지 않음
- `sender_unavailable`: 장비의 문자 발송이 꺼져 있어 보내지 않음

**그 밖**
- `timeout`: 결과를 제때 받지 못함. 실제로는 보냈을 수 있으니 바로 다시 보내지 마세요.
- `carrier_error`: 통신사 오류
- `unknown`: 이유를 알 수 없음 */
  failureCode: string | null;
  /** 상대에게 전달된 것을 확인했는지입니다. `status`가 `sent`가 아니면 `null`입니다.

`false`면 보낸 것까지만 확인했습니다. 상대가 받았는지는 알 수 없습니다. */
  deliveryConfirmed: boolean | null;
  /** 메시지 종류입니다. 내용은 종류와 같은 이름의 필드에 있습니다. 새 값이 추가될 수 있습니다.

- `text`: 문자. 내용은 `text`에 있습니다.
- `alimtalk`: 카카오 알림톡. 내용은 `alimtalk`에 있습니다.
- `brand_message`: 카카오 브랜드 메시지. 내용은 `brandMessage`에 있습니다. */
  type: MessageV3Type;
  /** 메시지 방향입니다.

- `inbound`: 받은 메시지
- `outbound`: 보낸 메시지 */
  direction: MessageV3Direction;
  /** 발신번호입니다. E.164 형식입니다. 예: `+821012345678`

바꿀 수 없는 값은 그대로 줍니다. 짧은 번호나 통신사가 보낸 특수한 번호 등입니다.

카카오 메시지는 상대에게 번호가 아니라 채널이 보입니다. 알림톡의 이 값은 대신 문자를 보낼 때 쓰는 번호입니다. */
  from: string;
  /** 수신번호입니다. E.164 형식입니다. 예: `+821012345678`

바꿀 수 없는 값은 그대로 줍니다. */
  to: string;
  /** 문자의 내용입니다. 다른 종류의 메시지면 `null`입니다. */
  text: MessageV3Text | null;
  /** 알림톡의 내용입니다. 다른 종류의 메시지면 `null`입니다. */
  alimtalk: MessageV3Alimtalk | null;
  /** 브랜드 메시지의 내용입니다. 다른 종류의 메시지면 `null`입니다. */
  brandMessage: MessageV3BrandMessage | null;
  /** 이 알림톡을 보내지 못해 대신 보낸 문자의 ID입니다. 대신 보낸 문자가 없으면 `null`입니다.

값이 있으면 받는 사람에게 문자가 갔을 수 있습니다. 다시 보내기 전에 그 문자의 상태를 확인하세요. */
  fallbackMessageId: string | null;
  /** 알림톡을 보내지 못해 대신 보낸 문자면 원래 알림톡의 ID입니다. 아니면 `null`입니다. */
  fallbackOfMessageId: string | null;
  /** 보내기를 요청했거나 메시지를 받은 시각입니다. */
  createdAt: string;
  /** 메시지 기록이 마지막으로 바뀐 시각입니다. 응답의 다른 값이 그대로여도 바뀔 수 있습니다. */
  updatedAt: string;
}

export namespace MessageV3 {
  export type Status = MessageV3Status;
  export const Status = MessageV3Status;
  export type Type = MessageV3Type;
  export const Type = MessageV3Type;
  export type Direction = MessageV3Direction;
  export const Direction = MessageV3Direction;
  export interface Text {
    format: MessageV3Text['format'];
    subject: MessageV3Text['subject'];
    body: MessageV3Text['body'];
    media: MessageV3Text['media'];
  }
  export namespace Text {
    export type Format = MessageV3TextFormat;
    export const Format = MessageV3TextFormat;
    export type Media = MessageV3TextMedia;
    export namespace Media {
      export type Item = MessageV3TextMediaItem;
    }
  }
  export interface Alimtalk {
    channelId: MessageV3Alimtalk['channelId'];
    templateId: MessageV3Alimtalk['templateId'];
    body: MessageV3Alimtalk['body'];
  }
  export interface BrandMessage {
    channelId: MessageV3BrandMessage['channelId'];
    templateId: MessageV3BrandMessage['templateId'];
    body: MessageV3BrandMessage['body'];
  }
}

/**
 * Cast schema for the MessageV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const messageV3 = core.cast.identity<MessageV3>();

/**
 * Cast schema for mapping API responses to the MessageV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const messageV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'messageId',
      'status',
      'failureCode',
      'deliveryConfirmed',
      'type',
      'direction',
      'from',
      'to',
      'text',
      'alimtalk',
      'brandMessage',
      'fallbackMessageId',
      'fallbackOfMessageId',
      'createdAt',
      'updatedAt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      messageId: raw['messageId'],
      status: raw['status'],
      failureCode: raw['failureCode'],
      deliveryConfirmed: raw['deliveryConfirmed'],
      type: raw['type'],
      direction: raw['direction'],
      from: raw['from'],
      to: raw['to'],
      text: raw['text'] == null ? raw['text'] : messageV3TextResponse.parse(raw['text']),
      alimtalk:
        raw['alimtalk'] == null
          ? raw['alimtalk']
          : messageV3AlimtalkResponse.parse(raw['alimtalk']),
      brandMessage:
        raw['brandMessage'] == null
          ? raw['brandMessage']
          : messageV3BrandMessageResponse.parse(raw['brandMessage']),
      fallbackMessageId: raw['fallbackMessageId'],
      fallbackOfMessageId: raw['fallbackOfMessageId'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'messageId',
    'status',
    'failureCode',
    'deliveryConfirmed',
    'type',
    'direction',
    'from',
    'to',
    'text',
    'alimtalk',
    'brandMessage',
    'fallbackMessageId',
    'fallbackOfMessageId',
    'createdAt',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the MessageV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const messageV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      messageId: raw['messageId'],
      status: raw['status'],
      failureCode: raw['failureCode'],
      deliveryConfirmed: raw['deliveryConfirmed'],
      type: raw['type'],
      direction: raw['direction'],
      from: raw['from'],
      to: raw['to'],
      text: raw['text'] == null ? raw['text'] : messageV3TextRequest.parse(raw['text']),
      alimtalk:
        raw['alimtalk'] == null ? raw['alimtalk'] : messageV3AlimtalkRequest.parse(raw['alimtalk']),
      brandMessage:
        raw['brandMessage'] == null
          ? raw['brandMessage']
          : messageV3BrandMessageRequest.parse(raw['brandMessage']),
      fallbackMessageId: raw['fallbackMessageId'],
      fallbackOfMessageId: raw['fallbackOfMessageId'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'messageId',
    'status',
    'failureCode',
    'deliveryConfirmed',
    'type',
    'direction',
    'from',
    'to',
    'text',
    'alimtalk',
    'brandMessage',
    'fallbackMessageId',
    'fallbackOfMessageId',
    'createdAt',
    'updatedAt',
  ],
);
