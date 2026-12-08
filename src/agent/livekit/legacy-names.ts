/**
 * 0.x 이름(`ClawOps*`)을 같은 객체로 다시 내보낸다. 옛 코드는 바꾸지 않아도 동작한다.
 * `loadClawOpsIO()` 결과에는 `ClawOpsAudioInput`·`ClawOpsAudioOutput` 도 그대로 들어 있다.
 */
import { createKATPhoneTools } from './toolset.js';
import type { KATPhoneTools } from './toolset.js';
import { loadKATIO } from './io.js';
import type { KATIO, KATAudioInputInstance, KATAudioOutputInstance } from './io.js';

/** @deprecated `createKATPhoneTools` 로 바뀜, 계속 동작(같은 함수) */
export const createClawOpsPhoneTools = createKATPhoneTools;
/** @deprecated `KATPhoneTools` 로 바뀜, 계속 동작 */
export type ClawOpsPhoneTools = KATPhoneTools;

/** @deprecated `loadKATIO` 로 바뀜, 계속 동작(같은 함수) */
export const loadClawOpsIO = loadKATIO;
/** @deprecated `KATIO` 로 바뀜, 계속 동작 */
export type ClawOpsIO = KATIO;
/** @deprecated `KATAudioInputInstance` 로 바뀜, 계속 동작 */
export type ClawOpsAudioInputInstance = KATAudioInputInstance;
/** @deprecated `KATAudioOutputInstance` 로 바뀜, 계속 동작 */
export type ClawOpsAudioOutputInstance = KATAudioOutputInstance;
