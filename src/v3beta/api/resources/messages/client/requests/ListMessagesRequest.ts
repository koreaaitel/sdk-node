import { CallNumberFilter } from '../../../../types/CallNumberFilter';
import { MessageStatusFilter, messageStatusFilter } from '../../types/MessageStatusFilter';
import { MessageTypeFilter, messageTypeFilter } from '../../types/MessageTypeFilter';
import {
  MessageTextFormatFilter,
  messageTextFormatFilter,
} from '../../types/MessageTextFormatFilter';
import { MessageDirectionFilter, messageDirectionFilter } from '../../types/MessageDirectionFilter';

export interface ListMessagesRequest {
  /**
   * 발신번호입니다. 최대 20개입니다.
   *
   * - `01012345678`, `010-1234-5678`, `+821012345678` 형식을 모두 받습니다. 번호로 읽을 수 없는 값이면 맞는 메시지가 없어 빈 목록을 받습니다.
   * - 요청 주소에 직접 쓸 때는 `+`를 `%2B`로 바꾸세요. 예: `from=%2B821012345678`
   * - 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `from=07012340001&from=07012340002`
   */
  from?: string | CallNumberFilter;
  /**
   * 수신번호입니다. 최대 20개입니다. 번호 형식은 `from`과 같습니다.
   *
   * 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `to=01012345678&to=01087654321`
   */
  to?: string | CallNumberFilter;
  /**
   * 이 번호가 발신번호(`from`)나 수신번호(`to`)인 메시지를 조회합니다. 최대 20개입니다.
   *
   * - 보낸 메시지와 받은 메시지를 한 번에 찾을 때 쓰세요.
   * - `from`이나 `to`와 함께 쓰면 `400`을 받습니다.
   * - 번호 형식은 `from`과 같습니다.
   * - 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `number=07012340001&number=07012340002`
   */
  number?: string | CallNumberFilter;
  /**
   * 메시지 상태입니다. 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `status=queued&status=failed`
   *
   * - `queued`: 보내는 중이거나 결과를 기다리는 중
   * - `sent`: 보냄
   * - `failed`: 보내지 못함
   * - `received`: 받은 메시지
   */
  status?: MessageStatusFilter | MessageStatusFilter[];
  /**
   * 메시지 종류입니다. 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `type=text&type=alimtalk`
   *
   * - `text`: 문자
   * - `alimtalk`: 카카오 알림톡
   * - `brand_message`: 카카오 브랜드 메시지
   */
  type?: MessageTypeFilter | MessageTypeFilter[];
  /**
   * 문자의 형식입니다. 넣으면 문자만 조회합니다. 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `textFormat=sms&textFormat=lms`
   *
   * - `sms`: 짧은 문자
   * - `lms`: 긴 문자
   * - `mms`: 이미지를 넣을 수 있는 문자
   */
  textFormat?: MessageTextFormatFilter | MessageTextFormatFilter[];
  /**
   * 메시지 방향입니다.
   *
   * - `inbound`: 받은 메시지
   * - `outbound`: 보낸 메시지
   */
  direction?: MessageDirectionFilter;
  /**
   * 이 시각부터 보내거나 받은 메시지만 조회합니다. 정확히 이 시각의 메시지도 포함합니다.
   *
   * - 시간대를 꼭 넣으세요. 예: `2026-12-28T00:00:00Z`(UTC), `2026-12-28T09:00:00+09:00`(한국 시간)
   * - 요청 주소에 직접 쓸 때는 `+`를 `%2B`로 바꾸세요.
   */
  createdAfter?: string;
  /**
   * 이 시각 전에 보내거나 받은 메시지만 조회합니다. 정확히 이 시각의 메시지는 뺍니다.
   *
   * - 시간대를 꼭 넣으세요. 예: `2026-12-29T00:00:00Z`(UTC), `2026-12-29T09:00:00+09:00`(한국 시간)
   * - 요청 주소에 직접 쓸 때는 `+`를 `%2B`로 바꾸세요.
   */
  createdBefore?: string;
  /** 한 번에 받을 메시지 수입니다. 1부터 200까지이고, 기본값은 20입니다. */
  limit?: number;
  /**
   * 다음 페이지를 조회할 때 넣는 값입니다. 이전 응답의 `nextCursor`를 그대로 넣으세요.
   *
   * - 필터는 이전 요청과 같아야 합니다. 바꾸면 `400 invalid_cursor`를 받습니다.
   * - `limit`은 바꿔도 됩니다.
   * - 받은 뒤 최소 24시간 동안 쓸 수 있습니다.
   */
  cursor?: string;
}
