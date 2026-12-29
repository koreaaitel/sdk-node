import { CallNumberFilter } from '../../../../types/CallNumberFilter';
import {
  ListCallsRequestStatusItem,
  listCallsRequestStatusItem,
} from '../../types/ListCallsRequestStatusItem';
import {
  ListCallsRequestDirection,
  listCallsRequestDirection,
} from '../../types/ListCallsRequestDirection';

export interface ListCallsRequest {
  /** 발신번호입니다. 여러 번 쓸 수 있습니다. E.164(`+821012345678`), 국내 표기(`01012345678`), 하이픈이 있는 번호를 모두 받습니다. `+` 는 `%2B` 로 보내세요. */
  from?: string | CallNumberFilter;
  /** 수신번호입니다. 여러 번 쓸 수 있습니다. */
  to?: string | CallNumberFilter;
  /** 발신번호, 수신번호, 발신자가 원래 건 번호 중 하나라도 같은 통화입니다. `from`·`to` 와 함께 쓰면 `400` 입니다. */
  number?: string | CallNumberFilter;
  /** 통화 상태입니다. 여러 번 쓸 수 있습니다. */
  status?: ListCallsRequestStatusItem | ListCallsRequestStatusItem[];
  /** 통화 방향입니다. */
  direction?: ListCallsRequestDirection;
  /** 이 시각부터 시작된 통화입니다(포함). 시간대가 있는 RFC 3339 형식입니다. */
  startedAfter?: string;
  /** 이 시각 전에 시작된 통화입니다(포함하지 않음). 시간대가 있는 RFC 3339 형식입니다. */
  startedBefore?: string;
  /** `true` 면 다른 통화에서 이어진 통화(`parentCallId` 가 있는 통화)를 뺍니다. */
  rootOnly?: boolean;
  /** 이 통화 배치에서 나간 통화만 조회합니다. */
  batchId?: string;
  /** 통화 종료 사유입니다. 여러 번 쓸 수 있습니다. */
  hangupCause?: string | string[];
  /** 한 번에 받을 통화 수입니다. */
  limit?: number;
  /** 이전 응답의 `nextCursor` 입니다. 조건을 바꾸면 쓸 수 없고, `limit` 은 바꿔도 됩니다. 발급 뒤 최소 24시간 쓸 수 있습니다. */
  cursor?: string;
}
