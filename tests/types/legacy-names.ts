// 0.x 코드가 1.0 에서도 타입까지 그대로 통과하는지 — `npm run typecheck` 가 이 파일을 컴파일한다.
import ClawOpsDefault, { ClawOps, ClawOpsError, KAT, KATError } from '../../src/index.js';
import type { ClawOpsOptions, ClawOpsErrorCode } from '../../src/index.js';
import { ClawOpsAgent, KATAgent } from '../../src/agent/index.js';
import type { ClawOpsAgentOptions, NumberlessClawOpsAgentOptions } from '../../src/agent/index.js';
import { createClawOpsPhoneTools, loadClawOpsIO } from '../../src/agent/livekit/index.js';
import type {
  ClawOpsPhoneTools,
  ClawOpsIO,
  ClawOpsAudioInputInstance,
  ClawOpsAudioOutputInstance,
} from '../../src/agent/livekit/index.js';
import {
  ClawOpsMessageService,
  CLAWOPS_FAILURE_STATUS_CODE,
  sweepFailedAlimtalk,
} from '../../src/solapi/index.js';
import type {
  ClawOpsMessageServiceOptions,
  ClawOpsMessageServiceConstructor,
  ClawOpsTextOnlyService,
} from '../../src/solapi/index.js';
import type { SolapiMessageService } from 'solapi';

declare const solapi: SolapiMessageService;
declare const agentOptions: ClawOpsAgentOptions;
declare const numberless: NumberlessClawOpsAgentOptions;

const options: ClawOpsOptions = { apiKey: 'sk', accountId: 'AC' };
const client: ClawOps = new ClawOps(options);
const viaDefault: ClawOps = new ClawOpsDefault(options);
const crossNew: KAT = client;
const crossOld: ClawOps = new KAT(options);

function handle(e: unknown): ClawOpsErrorCode | undefined {
  if (e instanceof ClawOpsError) {
    const err: ClawOpsError = e;
    const asNew: KATError = err;
    return asNew.message as ClawOpsErrorCode;
  }
  return undefined;
}

const agent: ClawOpsAgent = new ClawOpsAgent(agentOptions);
const agentFromNumberless: KATAgent = new ClawOpsAgent(numberless);

// /solapi — 0.x 옵션 키 `clawops`
const full: SolapiMessageService = new ClawOpsMessageService({
  clawops: client,
  from: '070',
  solapi,
});
const textOnly: ClawOpsTextOnlyService = new ClawOpsMessageService({
  clawops: client,
  from: '070',
});
const opts: ClawOpsMessageServiceOptions = { clawops: client, from: '070' };
const ctor: ClawOpsMessageServiceConstructor = ClawOpsMessageService;
const code: 'CLAWOPS' = CLAWOPS_FAILURE_STATUS_CODE;
void sweepFailedAlimtalk({ clawops: client, solapi, from: '070' });

// /agent/livekit
async function livekit(): Promise<void> {
  const io: ClawOpsIO = await loadClawOpsIO();
  const { ClawOpsAudioInput, ClawOpsAudioOutput } = io;
  const input: ClawOpsAudioInputInstance = new ClawOpsAudioInput();
  const output: ClawOpsAudioOutputInstance = new ClawOpsAudioOutput({
    sendAudio() {},
    clearAudio() {},
  });
  const tools: ClawOpsPhoneTools = createClawOpsPhoneTools({}, { enabled: new Set() });
  void [input, output, tools];
}

void [
  viaDefault,
  crossNew,
  crossOld,
  handle,
  agent,
  agentFromNumberless,
  full,
  textOnly,
  opts,
  ctor,
  code,
  livekit,
];

// 클라이언트 키가 아예 없으면 타입 오류여야 한다 — 두 키를 다 선택으로 풀어 버리지 않았는지
// @ts-expect-error kat 도 clawops 도 없다
void (() => new ClawOpsMessageService({ from: '070' }));
