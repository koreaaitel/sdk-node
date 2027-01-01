import * as core from '../../../../core';
import {
  CreateCallsRequestStatusCallbackEventsItem,
  createCallsRequestStatusCallbackEventsItem,
} from './CreateCallsRequestStatusCallbackEventsItem';
import { CreateCallsRequestStatusCallbackEvents } from '../../../types/CreateCallsRequestStatusCallbackEvents';

/**
 * 통화 상태가 바뀔 때마다 알림을 받을 곳입니다. 알림의 내용과 확인 방법은 [통화 상태 웹훅](https://koreaaitel.com/docs/webhooks/status)에 있습니다.

알림이 오지 않을 수도 있는 통화는 통화 조회로 확인하세요.
- 고객이 걸어 오지 않아 `expired`가 된 통화
- 고객이 걸어 왔지만 우리 쪽 오류로 이어 걸지 못한 통화
- 결과를 알 수 없어 나중에 정리된 통화. 걸고 40분이 지나도 알림이 없으면 조회하세요.
 */
export interface CreateCallsRequestStatusCallback {
  /** 알림을 받을 주소입니다. 내부망 주소는 쓸 수 없습니다. */
  url: string;
  /** 받을 알림입니다. 생략하면 `transfer`를 뺀 네 가지를 모두 받습니다.

- `initiated`: 걸기 시작함
- `ringing`: 연결하는 중
- `answered`: 상대가 받음
- `completed`: 통화가 끝남. 받지 않은 통화와 걸지 못한 통화도 포함합니다.
- `transfer`: 통화를 다른 곳으로 전환함 */
  events?: CreateCallsRequestStatusCallbackEventsItem[];
}

export namespace CreateCallsRequestStatusCallback {
  export type Events = CreateCallsRequestStatusCallbackEvents;
  export namespace Events {
    export type Item = CreateCallsRequestStatusCallbackEventsItem;
    export const Item = CreateCallsRequestStatusCallbackEventsItem;
  }
}

/**
 * Cast schema for the CreateCallsRequestStatusCallback model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequestStatusCallback =
  core.cast.identity<CreateCallsRequestStatusCallback>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequestStatusCallback application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestStatusCallbackResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['url', 'events']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, url: raw['url'], events: raw['events'] };
  },
  ['url'],
);

/**
 * Cast schema for mapping the CreateCallsRequestStatusCallback application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestStatusCallbackRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { url: raw['url'], events: raw['events'] };
  },
  ['url'],
);
