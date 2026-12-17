// npm run build 후 KAT_API_KEY와 KAT_ACCOUNT_ID를 설정해 실행합니다. 조회만 수행합니다.
import { KAT } from '@koreaaitel/sdk';
const client = new KAT();
for (const q of (await client.queues.list()).queues)
  console.log(q.friendlyName, q.currentSize, q.averageWaitTime);
for (const room of (await client.conferences.list({ status: 'in-progress' })).conferences)
  console.log(room.conferenceId, room.participantCount);
