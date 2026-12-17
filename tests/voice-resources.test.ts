import { test, expect, vi } from 'vitest';
import { KAT } from '../src/client.js';
test('conference consent, invite and queue move keep their request keys', async () => {
  const fetch = vi.fn<typeof globalThis.fetch>();
  const client = new KAT({ accountId: 'AC_other', apiKey: 'fixture', fetch }).accounts('AC_test');
  for (const data of [
    { conferenceId: 'CF1', operationId: 'OP1' },
    { conferenceId: 'CF1', operationId: 'OP2', participantId: 'CP1', callId: 'CA2' },
    { entryId: 'QE1', callId: 'CA1', status: 'accepted' },
  ])
    fetch.mockResolvedValueOnce(new Response(JSON.stringify(data), { status: 202 }));
  const op = await client.conferences.promote(
    'CA1',
    { recordingConsent: true },
    { idempotencyKey: 'promote' },
  );
  await client.conferences.invite(op.conferenceId, { agentId: 'S1' }, { idempotencyKey: 'invite' });
  const result = await client.queues.move(
    'QU1',
    'Front',
    { url: 'https://example.com/next' },
    { idempotencyKey: 'move' },
  );
  expect(result.entryId).toBe('QE1');
  expect(
    fetch.mock.calls.map(([, options]) => new Headers(options?.headers).get('Idempotency-Key')),
  ).toEqual(['promote', 'invite', 'move']);
  expect(String(fetch.mock.calls[2]![0])).toContain('/AC_test/queues/QU1/members/Front');
  expect(JSON.parse(String(fetch.mock.calls[0]![1]?.body))).toMatchObject({
    recordingConsent: true,
    callerEndConferenceOnExit: true,
    agentEndConferenceOnExit: true,
  });
  await expect(client.queues.get('../invalid')).rejects.toThrow();
});
