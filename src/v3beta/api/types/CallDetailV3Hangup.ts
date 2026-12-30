import * as core from '../../core';
import { CallDetailV3HangupSource, callDetailV3HangupSource } from './CallDetailV3HangupSource';

/**
 * 통화가 어떻게 끝났는지입니다. 진행 중이거나 기록이 없으면 `null`입니다.
 */
export interface CallDetailV3Hangup {
  /** 통화가 끝난 이유입니다. 기록이 없으면 `null`입니다. 새 값이 추가될 수 있습니다.

값마다의 뜻은 [통화 실패 사유](https://koreaaitel.com/docs/call-failure-causes)에 있습니다. */
  cause: string | null;
  /** 통화를 끝낸 쪽입니다. 새 값이 추가될 수 있습니다.

- `caller`: 건 쪽
- `callee`: 받는 쪽
- `carrier`: 통신망
- `app`: 통화를 처리하다 난 오류. 고객 웹훅의 오류도 포함합니다.
- `system`: 비정상으로 남은 통화를 시스템이 정리함
- `null`: 알 수 없음 */
  source: CallDetailV3HangupSource | null;
  /** 통신망이 알려 준 통화 종료 코드(Q.850)입니다. 기록이 없으면 `null`입니다. */
  q850Code: number | null;
  /** 통신망이 알려 준 SIP 응답 코드입니다. 기록이 없으면 `null`입니다. */
  sipCode: number | null;
}

export namespace CallDetailV3Hangup {
  export type Source = CallDetailV3HangupSource;
  export const Source = CallDetailV3HangupSource;
}

/**
 * Cast schema for the CallDetailV3Hangup model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callDetailV3Hangup = core.cast.identity<CallDetailV3Hangup>();

/**
 * Cast schema for mapping API responses to the CallDetailV3Hangup application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callDetailV3HangupResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['cause', 'source', 'q850Code', 'sipCode']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      cause: raw['cause'],
      source: raw['source'],
      q850Code: raw['q850Code'],
      sipCode: raw['sipCode'],
    };
  },
  ['cause', 'source', 'q850Code', 'sipCode'],
);

/**
 * Cast schema for mapping the CallDetailV3Hangup application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callDetailV3HangupRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      cause: raw['cause'],
      source: raw['source'],
      q850Code: raw['q850Code'],
      sipCode: raw['sipCode'],
    };
  },
  ['cause', 'source', 'q850Code', 'sipCode'],
);
