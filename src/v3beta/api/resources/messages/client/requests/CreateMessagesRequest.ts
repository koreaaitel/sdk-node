import {
  CreateMessagesRequestType,
  createMessagesRequestType,
} from '../../types/CreateMessagesRequestType';
import {
  CreateMessagesRequestText,
  createMessagesRequestText,
} from '../../types/CreateMessagesRequestText';
import {
  CreateMessagesRequestAlimtalk,
  createMessagesRequestAlimtalk,
} from '../../types/CreateMessagesRequestAlimtalk';
import {
  CreateMessagesRequestFallback,
  createMessagesRequestFallback,
} from '../../types/CreateMessagesRequestFallback';
import { CreateMessagesRequestTextFormat } from '../../types/CreateMessagesRequestTextFormat';
import { CreateMessagesRequestFallbackType } from '../../types/CreateMessagesRequestFallbackType';
import { CreateMessagesRequestFallbackText } from '../../types/CreateMessagesRequestFallbackText';

export interface CreateMessagesRequest {
  /**
   * 같은 요청이 두 번 처리되지 않게 하는 고유한 값입니다. 요청마다 새 UUID를 만들어 넣으세요.
   *
   * 응답을 받지 못했거나 `5xx`를 받아 다시 보낼 때는 같은 키를 쓰세요. 키는 24시간 동안 유지됩니다.
   *
   * `2xx`를 받은 뒤 실패한 일을 처음부터 다시 할 때는 새 키를 쓰세요. 같은 키로는 처음 응답만 다시 받습니다.
   *
   * **같은 키로 다시 보내면**
   * - 본문이 같으면 처음 응답을 그대로 줍니다. 처음 요청이 중간에 끊겼으면 지금 상태를 줄 수도 있습니다.
   * - 처음 요청을 아직 처리하고 있으면 `409 idempotency_in_progress`입니다.
   * - 본문이 다르면 `422 idempotency_key_reused`입니다.
   * - 처음 요청이 `4xx`나 `5xx`로 끝났으면 새 요청으로 처리합니다.
   *
   * **형식**
   * - 공백과 큰따옴표가 없는 영문, 숫자, 기호 1~255자입니다.
   * - 값 전체를 큰따옴표로 감싸도 됩니다.
   */
  'Idempotency-Key'?: string;
  /**
   * 발신번호입니다. 콘솔에서 승인된 문자 발신번호여야 합니다. 알림톡을 보낼 때도 필요합니다.
   *
   * 앱에서 문자 보내기를 켠 본인 휴대전화 번호는 승인 없이 쓸 수 있습니다. 이 번호로는 문자만 보낼 수 있고 알림톡은 보낼 수 없습니다.
   *
   * `+827012345678`, `07012345678`, `070-1234-5678` 형식을 모두 받습니다.
   */
  from: string;
  /** 수신번호입니다. 국내 번호만 보낼 수 있습니다. 형식은 `from`과 같습니다. */
  to: string;
  /**
   * 보낼 메시지의 종류입니다. 같은 이름의 필드에 내용을 넣으세요.
   *
   * - `text`: 문자
   * - `alimtalk`: 카카오 알림톡
   */
  type: CreateMessagesRequestType;
  /** 문자의 내용입니다. `type`이 `text`일 때 꼭 넣으세요. */
  text?: CreateMessagesRequestText;
  /** 알림톡의 내용입니다. `type`이 `alimtalk`일 때 꼭 넣으세요. 본문은 템플릿이 정합니다. */
  alimtalk?: CreateMessagesRequestAlimtalk;
  /**
   * 알림톡이 실패하면 대신 보낼 메시지입니다. 넣지 않으면 대신 보내지 않습니다.
   *
   * - `type`이 `alimtalk`일 때만 넣을 수 있습니다.
   * - 대신 보낸 문자는 문자 요금이 나옵니다.
   * - 카카오가 실패라고 알려 준 때만 보냅니다. 결과를 알 수 없으면 두 번 갈 수 있어 보내지 않습니다.
   * - 요청한 뒤에 한도가 차거나 수신거부가 되면 보내지 않습니다.
   *
   * 대신 보냈는지는 알림톡의 `fallbackMessageId`로 확인하세요.
   */
  fallback?: CreateMessagesRequestFallback;
  /** 어느 관리번호의 발송인지 나타내는 번호입니다. `from`과 명의가 다르면 보내지 않습니다. */
  managedNumber?: string;
}

export namespace CreateMessagesRequest {
  export type Type = CreateMessagesRequestType;
  export const Type = CreateMessagesRequestType;
  export interface Text {
    body: CreateMessagesRequestText['body'];
    subject?: CreateMessagesRequestText['subject'];
    mediaUrls?: CreateMessagesRequestText['mediaUrls'];
    format?: CreateMessagesRequestText['format'];
  }
  export namespace Text {
    export type Format = CreateMessagesRequestTextFormat;
    export const Format = CreateMessagesRequestTextFormat;
  }
  export interface Alimtalk {
    channelId: CreateMessagesRequestAlimtalk['channelId'];
    templateId: CreateMessagesRequestAlimtalk['templateId'];
    variables?: CreateMessagesRequestAlimtalk['variables'];
  }
  export interface Fallback {
    type: CreateMessagesRequestFallback['type'];
    text?: CreateMessagesRequestFallback['text'];
  }
  export namespace Fallback {
    export type Type = CreateMessagesRequestFallbackType;
    export const Type = CreateMessagesRequestFallbackType;
    export interface Text {
      body?: CreateMessagesRequestFallbackText['body'];
      subject?: CreateMessagesRequestFallbackText['subject'];
    }
  }
}
