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

const rid = 'CR_' + 'd'.repeat(32);
const reg = { ...owner, deviceBindingId: db, sharedNumber: '07000000000' };
const result = (status: string) => ({ registrationId: rid, status });
it('scopes shared registration management to one app and user', async () => {
  const { fetch, verify } = setup(...['active', 'stopped', 'suspended', 'revoked'].map(result));
  await verify.createCallerRegistration(reg);
  expect((await verify.getCallerRegistration(rid, owner)).status).toBe('stopped');
  await verify.suspendCallerRegistration(rid, owner);
  await verify.revokeCallerRegistration(rid, owner);
  const path = '/v2/caller-registrations';
  expect(fetch.mock.calls.map(([url, o]) => [o!.method, new URL(String(url)).pathname])).toEqual([
    ['POST', path],
    ['GET', path + '/' + rid],
    ['POST', path + '/' + rid + '/suspend'],
    ['DELETE', path + '/' + rid],
  ]);
  for (const [, o] of fetch.mock.calls)
    expect(o!.headers).toMatchObject({
      'X-Verify-App-Id': owner.appId,
      'X-Verify-User-Id': owner.externalUserId,
    });
  expect(JSON.parse(String(fetch.mock.calls[0][1]!.body))).toEqual({
    deviceBindingId: db,
    sharedNumber: reg.sharedNumber,
  });
});
it('rejects untrusted caller fields, wrong IDs and contradictory mutations', async () => {
  const { fetch, verify } = setup(
    { ...result('active'), registrationId: 'CR_' + 'f'.repeat(32) },
    result('active'),
    { ...result('active'), token: 'invalid' },
  );
  const extra = { ...reg, from: '01000000000' };
  expect(() => verify.createCallerRegistration(extra)).toThrow();
  expect(() => verify.createCallerRegistration({ ...reg, sharedNumber: '01000000000' })).toThrow();
  expect(() => verify.getCallerRegistration('../', owner)).toThrow();
  expect(fetch).not.toHaveBeenCalled();
  await expect(verify.getCallerRegistration(rid, owner)).rejects.toThrow();
  await expect(verify.revokeCallerRegistration(rid, owner)).rejects.toThrow();
  await expect(verify.createCallerRegistration(reg)).rejects.toThrow();
});
it('does not replay registration mutations', async () => {
  const { fetch, verify } = setup();
  fetch.mockImplementation(async () => Response.json({}, { status: 503 }));
  await expect(verify.createCallerRegistration(reg)).rejects.toThrow();
  await expect(verify.suspendCallerRegistration(rid, owner)).rejects.toThrow();
  await expect(verify.revokeCallerRegistration(rid, owner)).rejects.toThrow();
  expect(fetch).toHaveBeenCalledTimes(3);
});
