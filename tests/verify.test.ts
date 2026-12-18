import { expect, it, vi } from 'vitest';
import { KAT } from '../src/client.js';

const owner = { appId: 'demo', externalUserId: 'user-1' };
const id = 'VS_' + 'a'.repeat(32);
const db = 'DB_' + 'b'.repeat(32);
const cid = 'VC_' + 'c'.repeat(32);
const input = {
  ...owner,
  platform: 'android' as const,
  phoneNumber: '01000000000',
  keyFingerprint: 'a'.repeat(64),
  idempotencyKey: 'request-1',
};
const session = {
  ...owner,
  platform: 'android',
  verificationSessionId: id,
  phoneNumber: '010****0000',
  policyId: 'mobile_basic',
  policyVersion: 1,
  channel: 'sms_inbound',
  status: 'pending',
  phoneNumberVerified: false,
  deviceBound: false,
  deviceBindingId: null,
  expiresAt: 'later',
  verifiedAt: null,
};
const ticket = { ...session, sessionToken: 'vst_' + 'a'.repeat(43) };
const binding = {
  ...owner,
  platform: 'android',
  verificationSessionId: id,
  deviceBindingId: db,
  status: 'active',
  verifiedAt: 'now',
  expiresAt: 'later',
  revokedAt: null,
  lastAuthenticatedAt: null,
};
const challenge = 'kat-binding-v1.' + 'x'.repeat(43);
const proof = { challengeId: cid, challenge, signature: 'MEYCIQ==' };

function setup(...responses: unknown[]) {
  const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json(responses.shift()));
  return { fetch, verify: new KAT({ apiKey: 'test', accountId: 'AC', fetch }).verify };
}

it('uses scoped v2 routes and never sends identity headers during creation', async () => {
  const { fetch, verify } = setup(
    ticket,
    { verificationSessionId: id },
    session,
    { ...session, status: 'canceled' },
    { data: [binding], nextCursor: null },
    binding,
    { deviceBindingId: db, challengeId: cid, challenge, expiresAt: 'later' },
    { ...binding, challengeId: cid, bindingVerified: true },
    { ...binding, status: 'revoked' },
  );
  expect(await verify.createSession(input)).toEqual(ticket);
  expect(await verify.createSession(input)).toEqual({ verificationSessionId: id });
  await verify.getSession(id, owner);
  await verify.cancelSession(id, owner);
  await verify.listBindings(owner, db);
  await verify.getBinding(db, owner);
  expect(() => verify.createBindingChallenge(db, owner, 'bad key')).toThrow();
  await verify.createBindingChallenge(db, owner, 'action-1');
  await verify.verifyBinding(db, owner, proof);
  await verify.revokeBinding(db, owner);
  const calls = fetch.mock.calls;
  expect(calls.map(([url, opts]) => opts!.method + ' ' + String(url).split('.com')[1])).toEqual([
    'POST /v2/verification-sessions',
    'POST /v2/verification-sessions',
    'GET /v2/verification-sessions/' + id,
    'DELETE /v2/verification-sessions/' + id,
    'GET /v2/device-bindings?after=' + db,
    'GET /v2/device-bindings/' + db,
    'POST /v2/device-bindings/' + db + '/challenges',
    'POST /v2/device-bindings/' + db + '/challenges/' + cid + '/verify',
    'DELETE /v2/device-bindings/' + db,
  ]);
  expect(JSON.parse(String(calls[0][1]!.body))).toEqual(input);
  expect(calls[0][1]!.headers).not.toHaveProperty('X-Verify-App-Id');
  for (const [, opts] of calls.slice(2))
    expect(opts!.headers).toMatchObject({
      'X-Verify-App-Id': 'demo',
      'X-Verify-User-Id': 'user-1',
      Authorization: 'Bearer test',
    });
  expect(JSON.parse(String(calls[6][1]!.body))).toEqual({ idempotencyKey: 'action-1' });
  expect(JSON.parse(String(calls[7][1]!.body))).toEqual({ challenge, signature: proof.signature });
});

it('rejects invalid paths, mismatched owners and incomplete proofs', async () => {
  const { fetch, verify } = setup(
    { ...binding, appId: 'other' },
    { ...session, status: 'verified' },
    { ...binding, challengeId: cid, bindingVerified: false },
  );
  expect(() => verify.getBinding('../other', owner)).toThrow();
  expect(() => verify.createSession({ ...input, keyFingerprint: 'bad' })).toThrow();
  expect(fetch).not.toHaveBeenCalled();
  await expect(verify.getBinding(db, owner)).rejects.toThrow();
  await expect(verify.getSession(id, owner)).rejects.toThrow();
  await expect(verify.verifyBinding(db, owner, proof)).rejects.toThrow();
});

it('does not automatically replay one-time requests', async () => {
  const { fetch, verify } = setup();
  fetch.mockImplementation(async () => Response.json({}, { status: 503 }));
  await expect(verify.createSession(input)).rejects.toThrow();
  await expect(verify.verifyBinding(db, owner, proof)).rejects.toThrow();
  expect(fetch).toHaveBeenCalledTimes(2);
});
