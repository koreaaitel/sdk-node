import * as core from '../../core';

/**
 * 알림톡의 내용입니다. 다른 종류의 메시지면 `null`입니다.
 */
export interface MessageV3Alimtalk {
  /** 보낸 카카오톡 채널의 ID입니다. 지금은 지운 채널의 ID일 수도 있습니다. 찾을 수 없으면 `null`입니다. */
  channelId: string | null;
  /** 보낸 알림톡 템플릿의 ID입니다. 지금은 지운 템플릿의 ID일 수도 있습니다. 찾을 수 없으면 `null`입니다. */
  templateId: string | null;
  /** 변수를 채운 본문입니다. 본문이 없으면 `null`입니다. 버튼과 강조 문구는 들어 있지 않습니다. */
  body: string | null;
}

/**
 * Cast schema for the MessageV3Alimtalk model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const messageV3Alimtalk = core.cast.identity<MessageV3Alimtalk>();

/**
 * Cast schema for mapping API responses to the MessageV3Alimtalk application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const messageV3AlimtalkResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['channelId', 'templateId', 'body']);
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
      body: raw['body'],
    };
  },
  ['channelId', 'templateId', 'body'],
);

/**
 * Cast schema for mapping the MessageV3Alimtalk application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const messageV3AlimtalkRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { channelId: raw['channelId'], templateId: raw['templateId'], body: raw['body'] };
  },
  ['channelId', 'templateId', 'body'],
);
