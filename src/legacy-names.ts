/**
 * 0.x 이름(`ClawOps*`). 1.0 에서 공개 이름이 `KAT*` 로 바뀌었지만 옛 코드가 한 줄도 안 바꿔도
 * 동작하도록 **같은 객체**를 옛 이름으로 다시 내보낸다 — `instanceof`·`extends` 가 그대로 맞는다.
 */
import { KAT } from './client.js';
import type { KATOptions } from './client.js';
import { KATError } from './error.js';
import type { KATErrorCode } from './error.js';

/** @deprecated `KAT` 로 바뀜, 계속 동작(같은 클래스) */
export const ClawOps = KAT;
/** @deprecated `KAT` 로 바뀜, 계속 동작(같은 클래스) */
export type ClawOps = KAT;

/** @deprecated `KATOptions` 로 바뀜, 계속 동작 */
export type ClawOpsOptions = KATOptions;

/** @deprecated `KATError` 로 바뀜, 계속 동작(같은 클래스 — `instanceof ClawOpsError` 가 맞는다) */
export const ClawOpsError = KATError;
/** @deprecated `KATError` 로 바뀜, 계속 동작(같은 클래스) */
export type ClawOpsError = KATError;

/** @deprecated `KATErrorCode` 로 바뀜, 계속 동작 */
export type ClawOpsErrorCode = KATErrorCode;
