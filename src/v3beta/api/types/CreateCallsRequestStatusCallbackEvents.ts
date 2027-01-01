import { CreateCallsRequestStatusCallbackEventsItem } from '../resources/calls/types/CreateCallsRequestStatusCallbackEventsItem';

/**
 * 받을 알림입니다. 생략하면 `transfer`를 뺀 네 가지를 모두 받습니다.

- `initiated`: 걸기 시작함
- `ringing`: 연결하는 중
- `answered`: 상대가 받음
- `completed`: 통화가 끝남. 받지 않은 통화와 걸지 못한 통화도 포함합니다.
- `transfer`: 통화를 다른 곳으로 전환함
 */
export type CreateCallsRequestStatusCallbackEvents = CreateCallsRequestStatusCallbackEventsItem[];
