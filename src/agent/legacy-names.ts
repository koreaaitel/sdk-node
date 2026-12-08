/**
 * 0.x 이름(`ClawOps*`)을 같은 객체로 다시 내보낸다. 옛 코드는 바꾸지 않아도 동작한다.
 */
import { KATAgent } from './agent.js';
import type { KATAgentOptions, NumberlessKATAgentOptions } from './agent.js';

/** @deprecated `KATAgent` 로 바뀜, 계속 동작(같은 클래스) */
export const ClawOpsAgent = KATAgent;
/** @deprecated `KATAgent` 로 바뀜, 계속 동작(같은 클래스) */
export type ClawOpsAgent = KATAgent;

/** @deprecated `KATAgentOptions` 로 바뀜, 계속 동작 */
export type ClawOpsAgentOptions = KATAgentOptions;

/** @deprecated `NumberlessKATAgentOptions` 로 바뀜, 계속 동작 */
export type NumberlessClawOpsAgentOptions = NumberlessKATAgentOptions;
