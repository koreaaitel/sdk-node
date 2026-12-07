/**
 * OpenTelemetry semantic attribute constants for KAT agent tracing.
 */

// Call attributes
export const ATTR_CALL_ID = 'kat.call.id';
export const ATTR_CALL_DIRECTION = 'kat.call.direction';
export const ATTR_CALL_FROM = 'kat.call.from';
export const ATTR_CALL_TO = 'kat.call.to';
export const ATTR_CALL_STATUS = 'kat.call.status';
export const ATTR_CALL_DURATION = 'kat.call.duration';

// Agent attributes
export const ATTR_AGENT_ID = 'kat.agent.id';
export const ATTR_AGENT_SESSION_TYPE = 'kat.agent.session_type';

// Pipeline attributes
export const ATTR_STT_PROVIDER = 'kat.stt.provider';
export const ATTR_STT_MODEL = 'kat.stt.model';
export const ATTR_STT_LANGUAGE = 'kat.stt.language';
export const ATTR_STT_TRANSCRIPT = 'kat.stt.transcript';

export const ATTR_LLM_PROVIDER = 'kat.llm.provider';
export const ATTR_LLM_MODEL = 'kat.llm.model';
export const ATTR_LLM_PROMPT_TOKENS = 'kat.llm.prompt_tokens';
export const ATTR_LLM_COMPLETION_TOKENS = 'kat.llm.completion_tokens';
export const ATTR_LLM_TOTAL_TOKENS = 'kat.llm.total_tokens';

export const ATTR_TTS_PROVIDER = 'kat.tts.provider';
export const ATTR_TTS_VOICE = 'kat.tts.voice';
export const ATTR_TTS_MODEL = 'kat.tts.model';

// Tool attributes
export const ATTR_TOOL_NAME = 'kat.tool.name';
export const ATTR_TOOL_RESULT = 'kat.tool.result';
export const ATTR_TOOL_ERROR = 'kat.tool.error';

// MCP attributes
export const ATTR_MCP_SERVER_NAME = 'kat.mcp.server_name';
export const ATTR_MCP_SERVER_TYPE = 'kat.mcp.server_type';

// Audio attributes
export const ATTR_AUDIO_SAMPLE_RATE = 'kat.audio.sample_rate';
export const ATTR_AUDIO_ENCODING = 'kat.audio.encoding';
export const ATTR_AUDIO_DURATION = 'kat.audio.duration';
