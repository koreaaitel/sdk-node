import * as core from '../../../../core';

/**
 * 알림톡의 내용입니다. `type`이 `alimtalk`일 때 꼭 넣으세요. 본문은 템플릿이 정합니다.
 */
export interface CreateMessagesRequestAlimtalk {
  /** 알림톡을 보낼 카카오톡 채널의 ID입니다. */
  channelId: string;
  /** 승인된 알림톡 템플릿의 ID입니다. */
  templateId: string;
  /** 템플릿 변수에 채울 값입니다. 이름은 `#{고객명}`이 아니라 `고객명`으로 쓰세요.

템플릿에 있는 변수를 모두 넣고, 없는 변수는 넣지 마세요. */
  variables?: Record<string, string>;
}

/**
 * Cast schema for the CreateMessagesRequestAlimtalk model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createMessagesRequestAlimtalk = core.cast.identity<CreateMessagesRequestAlimtalk>();

/**
 * Cast schema for mapping API responses to the CreateMessagesRequestAlimtalk application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createMessagesRequestAlimtalkResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['channelId', 'templateId', 'variables']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      channelId: raw['channelId'],
      templateId: raw['templateId'],
      variables: raw['variables'],
    };
  },
  ['channelId', 'templateId'],
);

/**
 * Cast schema for mapping the CreateMessagesRequestAlimtalk application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createMessagesRequestAlimtalkRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      channelId: raw['channelId'],
      templateId: raw['templateId'],
      variables: raw['variables'],
    };
  },
  ['channelId', 'templateId'],
);
