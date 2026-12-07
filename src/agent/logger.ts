/**
 * Logger factory for the KAT agent module.
 *
 * Provides a 2-level hierarchy matching the Python SDK:
 * - clawops.agent        (core: agent, session, control-ws, media-ws, recorder, mcp, realtime)
 * - clawops.agent.pipeline (pipeline: pipeline-session, stt, tts)
 */

import pino from 'pino';
import type { Logger } from 'pino';

// 로거 이름은 0.x 와 같다 — 로그 수집기의 필터가 이 이름에 걸려 있을 수 있다
const DEFAULT_LOGGER = pino({ name: 'clawops.agent' });

/** A silent logger that discards all output. */
export const NOOP_LOGGER = pino({ level: 'silent' });

/**
 * Create or return an agent-level logger.
 * If no user logger is provided, returns the default pino instance.
 */
export function createAgentLogger(userLogger?: Logger): Logger {
  return userLogger ?? DEFAULT_LOGGER;
}

/**
 * Create a pipeline child logger from a parent agent logger.
 * Adds `{ module: 'pipeline' }` to all log entries.
 */
export function createPipelineLogger(parent: Logger): Logger {
  return parent.child({ module: 'pipeline' });
}

export type { Logger };
