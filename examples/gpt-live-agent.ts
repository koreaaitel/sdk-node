/**
 * OpenAI GPT-Live(전이중 음성 모델)로 내 070 번호의 전화를 받는 음성 에이전트.
 *
 * GPT-Live 는 듣는 동시에 말하고, 언제 말을 시작하고 멈출지 스스로 정한다. 도구는 음성 모델이 아니라
 * 백엔드 Responses 모델(기본 gpt-5.6-luna)이 부른다 — `agent.tool()` 은 그대로 쓰면 된다.
 *
 * ── 설치 ──────────────────────────────────────────────────────────
 *     npm i @koreaaitel/sdk
 *
 * ── 환경변수 ──────────────────────────────────────────────────────
 *     export KOREAAITEL_API_KEY="sk_..."        # 필수
 *     export KOREAAITEL_ACCOUNT_ID="AC..."      # 필수
 *     export KOREAAITEL_FROM="07012341234"      # 필수 (전화를 받을 내 번호)
 *     export OPENAI_API_KEY="sk-..."            # 필수 (GPT-Live 는 유료 등급 키가 필요하다)
 *
 * ── 실행 ──────────────────────────────────────────────────────────
 *     npx tsx examples/gpt-live-agent.ts
 *
 * KOREAAITEL_FROM 번호로 전화를 걸면 에이전트가 먼저 인사한다. Ctrl+C 로 종료.
 */

import { BuiltinTool, ClawOpsAgent, GPTLive } from '@koreaaitel/sdk/agent';

const SYSTEM_PROMPT =
  "당신은 '클로숍 카페'의 전화 상담원입니다. 첫 인사는 「클로숍 카페입니다, 무엇을 도와드릴까요?」입니다. " +
  '짧고 자연스러운 존댓말로 응대하세요. 영업시간 질문은 확인한 뒤에 답하세요. ' +
  '손님이 작별 인사를 하면 인사하고 통화를 끝내세요.';

const from = process.env['KOREAAITEL_FROM'];
if (!from) throw new Error('KOREAAITEL_FROM 환경변수를 설정하세요 (전화를 받을 번호).');

const agent = new ClawOpsAgent({
  from,
  session: new GPTLive({
    systemPrompt: SYSTEM_PROMPT,
    model: 'gpt-live-1.1', // 기본값
    voice: 'noeul', // 한국어 음성(기본값)
    backendModel: 'gpt-5.6-luna', // 도구를 부르는 백엔드 모델(기본값)
  }),
  builtinTools: [BuiltinTool.HANG_UP],
});

agent.tool(
  'get_business_hours',
  '요일별 영업시간을 알려준다.',
  { day: { type: 'string', description: "요일 (예: '월요일', '토요일')" } },
  async ({ day }) => {
    if (day === '토요일' || day === '일요일') return `${day}은 휴무입니다.`;
    return `${day}은 오전 9시부터 오후 6시까지 영업합니다.`;
  },
);

agent.on('call_start', async (call) => {
  console.log(`통화 시작: ${call.fromNumber} -> ${call.toNumber}`);
});

agent.on('transcript', async (_call, role, text) => {
  console.log(`[transcript] ${role}: ${text}`);
});

agent.on('call_end', async (call) => {
  console.log(`통화 종료: ${call.callId}`);
});

await agent.serve();
