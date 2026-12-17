# 통화 대기열과 3자 통화

서버에 대기열 API가 배포된 뒤 사용합니다. KAT_API_KEY와 KAT_ACCOUNT_ID를 환경에 지정하세요. 저장소에서 npm run build 후 node examples/voice-queue.mjs를 실행하면 대기열과 진행 중인 회의의 첫 페이지를 조회합니다. 아래 코드는 설정을 변경하거나 초대 전화를 걸 수 있습니다.

```js
import { KAT } from '@koreaaitel/sdk';
const kat = new KAT();

async function createLine(number, agentId) {
  return kat.queues.create({ number, friendlyName: 'sales', maxSize: 10,
    maxWaitSeconds: 120, agentIds: [agentId] });
}

async function ready(agentId, version) {
  return kat.queues.setAvailability(agentId, { state: 'ready', version });
}

async function addAgent(callId, agentId, recordingConsent, operationKey) {
  if (recordingConsent !== true) throw new Error('참여자 동의 확인 필요');
  const room = await kat.conferences.promote(callId, { recordingConsent },
    { idempotencyKey: operationKey + '-promote' });
  const invite = await kat.conferences.invite(room.conferenceId, { agentId },
    { idempotencyKey: operationKey + '-invite' });
  return kat.conferences.operation(invite.operationId);
}
```

수신 VoiceML에서 `<Response><Enqueue>sales</Enqueue></Response>`를 반환합니다. 상담원 최초 버전은 0입니다. 준비 상태를 60초 이내에 갱신하고 충돌 시 queues.availability로 최신 버전을 읽습니다. 다른 상담원이 수동으로 호출하는 경로에는 `<Dial><Queue>sales</Queue></Dial>`을 사용합니다.

기존 2인 통화를 승격하면 원 참여자 중 한 명이 나갈 때 회의가 끝납니다. 같은 요청의 재시도에는 같은 operationKey를 사용하세요. 초대 접수 후 operation 상태와 participants 목록으로 참여를 확인합니다. updateParticipant의 hold와 muted는 독립적입니다. 대기자 이동은 queues.move에 대기열 ID, 통화 ID 또는 Front, 이동 URL을 담은 객체와 idempotencyKey 옵션을 전달합니다.
