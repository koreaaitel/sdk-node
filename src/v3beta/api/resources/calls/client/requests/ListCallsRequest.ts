import { CallNumberFilter } from '../../../../types/CallNumberFilter';
import { CallStatusFilter, callStatusFilter } from '../../types/CallStatusFilter';
import { CallDirectionFilter, callDirectionFilter } from '../../types/CallDirectionFilter';

export interface ListCallsRequest {
  /**
   * 발신번호입니다. 최대 20개입니다.
   *
   * - `01012345678`, `010-1234-5678`, `+821012345678` 형식을 모두 받습니다. 번호로 읽을 수 없는 값이면 맞는 통화가 없어 빈 목록을 받습니다.
   * - 요청 주소에 직접 쓸 때는 `+`를 `%2B`로 바꾸세요. 예: `from=%2B821012345678`
   * - 값을 여러 개 넣으면 그중 하나라도 맞는 통화를 조회합니다. 예: `from=07012340001&from=07012340002`
   */
  from?: string | CallNumberFilter;
  /**
   * 수신번호입니다. 최대 20개입니다. 번호 형식은 `from`과 같습니다.
   *
   * 값을 여러 개 넣으면 그중 하나라도 맞는 통화를 조회합니다. 예: `to=01012345678&to=0212345678`
   */
  to?: string | CallNumberFilter;
  /**
   * 이 번호가 발신번호(`from`), 수신번호(`to`), 처음 건 번호(`forwardedFrom`) 중 하나인 통화를 조회합니다. 최대 20개입니다.
   *
   * - 건 통화와 받은 통화를 한 번에 찾을 때 쓰세요.
   * - `from`이나 `to`와 함께 쓰면 `400`을 받습니다.
   * - 번호 형식은 `from`과 같습니다.
   * - 통화 중에 전환한 상대(`transfer.to`)는 찾지 않습니다.
   * - 값을 여러 개 넣으면 그중 하나라도 맞는 통화를 조회합니다. 예: `number=07012340001&number=07012340002`
   */
  number?: string | CallNumberFilter;
  /**
   * 통화 상태입니다. 값을 여러 개 넣으면 그중 하나라도 맞는 통화를 조회합니다. 예: `status=busy&status=no_answer`
   *
   * - `queued`: 발신을 기다리는 중
   * - `ringing`: 연결하는 중
   * - `in_progress`: 통화 중
   * - `completed`: 통화한 뒤 끝남
   * - `no_answer`: 받지 않음
   * - `busy`: 상대가 통화 중
   * - `rejected`: 거절함
   * - `canceled`: 받기 전에 건 쪽이 끊음
   * - `failed`: 연결하지 못함
   */
  status?: CallStatusFilter | CallStatusFilter[];
  /**
   * 통화 방향입니다.
   *
   * - `inbound`: 받은 통화
   * - `outbound`: 건 통화
   */
  direction?: CallDirectionFilter;
  /**
   * 이 시각부터 시작된 통화만 조회합니다. 정확히 이 시각에 시작된 통화도 포함합니다.
   *
   * 시작한 시각만 봅니다. 그 뒤에 상태가 바뀐 통화를 찾아 주지는 않습니다.
   *
   * - 시간대를 꼭 넣으세요. 예: `2026-12-28T00:00:00Z`(UTC), `2026-12-28T09:00:00+09:00`(한국 시간)
   * - 요청 주소에 직접 쓸 때는 `+`를 `%2B`로 바꾸세요.
   */
  startedAfter?: string;
  /**
   * 이 시각 전에 시작된 통화만 조회합니다. 정확히 이 시각에 시작된 통화는 뺍니다.
   *
   * - 시간대를 꼭 넣으세요. 예: `2026-12-29T00:00:00Z`(UTC), `2026-12-29T09:00:00+09:00`(한국 시간)
   * - 요청 주소에 직접 쓸 때는 `+`를 `%2B`로 바꾸세요.
   */
  startedBefore?: string;
  /**
   * `true`면 다른 통화에서 이어진 통화를 뺍니다. 기본값은 `false`입니다.
   *
   * 이어진 통화는 `parentCallId`가 있는 통화입니다. 통화를 다른 번호로 연결하거나, 같은 계정의 번호로 걸 때 생깁니다.
   */
  rootOnly?: boolean;
  /** 이 통화 배치로 건 통화만 조회합니다. */
  batchId?: string;
  /**
   * 통화가 끝난 이유입니다. 응답의 `hangup.cause` 값을 넣으세요. 최대 20개입니다.
   *
   * 값을 여러 개 넣으면 그중 하나라도 맞는 통화를 조회합니다. 예: `hangupCause=user_busy&hangupCause=no_answer`
   */
  hangupCause?: string | string[];
  /** 한 번에 받을 통화 수입니다. 1부터 200까지이고, 기본값은 20입니다. */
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
