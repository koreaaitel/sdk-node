import * as core from '../../core';

/**
 * 브랜드 메시지의 내용입니다. 다른 종류의 메시지면 `null`입니다.
 */
export interface MessageV3BrandMessage {
  /** 보낸 카카오톡 채널의 ID입니다. 지금은 지운 채널의 ID일 수도 있습니다. 찾을 수 없으면 `null`입니다. */
  channelId: string | null;
  /** 보낸 브랜드 메시지 템플릿의 ID입니다. 템플릿 없이 보냈거나 찾을 수 없으면 `null`입니다. */
  templateId: string | null;
  /** 변수를 채운 본문입니다. 본문이 없으면 `null`입니다. 버튼과 이미지는 들어 있지 않습니다. 카드가 여러 장이면 첫 장의 글만 있습니다. */
  body: string | null;
}

/**
 * Cast schema for the MessageV3BrandMessage model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const messageV3BrandMessage = core.cast.identity<MessageV3BrandMessage>();

/**
 * Cast schema for mapping API responses to the MessageV3BrandMessage application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const messageV3BrandMessageResponse = core.cast.object(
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
 * Cast schema for mapping the MessageV3BrandMessage application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const messageV3BrandMessageRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { channelId: raw['channelId'], templateId: raw['templateId'], body: raw['body'] };
  },
  ['channelId', 'templateId', 'body'],
);
