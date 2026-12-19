import { z } from 'zod';
import { APIResource } from '../resource.js';

const identifier = z.string().regex(/^[A-Za-z0-9_.:@-]{1,128}$/);
const scope = z.object({ appId: identifier, externalUserId: identifier });
const vs = z.string().regex(/^VS_[a-f0-9]{32}$/);
const db = z.string().regex(/^DB_[a-f0-9]{32}$/);
const registrations = '/v2/caller-registrations';
const cr = z.string().regex(/^CR_[a-f0-9]{32}$/);
const register = scope
  .extend({ deviceBindingId: db, sharedNumber: z.string().regex(/^070[0-9]{8}$/) })
  .strict();
const registration = z
  .object({
    registrationId: cr,
    status: z.enum(['active', 'stopped', 'suspended', 'revoked', 'expired']),
  })
  .strict();
export type CallerRegistration = z.infer<typeof registration>;
export type CreateCallerRegistrationParams = z.infer<typeof register>;
const vc = z.string().regex(/^VC_[a-f0-9]{32}$/);
const nonce = z.string().regex(/^kat-binding-v1\.[A-Za-z0-9_-]{43}$/);
const platform = z.enum(['ios', 'android']);
const create = scope
  .extend({
    platform,
    phoneNumber: z.string().regex(/^010[0-9]{8}$/),
    idempotencyKey: identifier,
    keyFingerprint: z.string().regex(/^[a-f0-9]{64}$/),
  })
  .strict();
const session = scope.extend({
  verificationSessionId: vs,
  platform,
  policyId: z.literal('mobile_basic'),
  policyVersion: z.literal(1),
  channel: z.literal('sms_inbound'),
  phoneNumber: z.string(),
  status: z.enum(['pending', 'verified', 'failed', 'canceled', 'expired']),
  phoneNumberVerified: z.boolean(),
  deviceBound: z.boolean(),
  deviceBindingId: db.nullable(),
  expiresAt: z.string(),
  verifiedAt: z.string().nullable(),
});
const binding = scope.extend({
  deviceBindingId: db,
  verificationSessionId: vs,
  platform,
  status: z.enum(['active', 'suspended', 'expired', 'revoked']),
  verifiedAt: z.string(),
  expiresAt: z.string(),
  revokedAt: z.string().nullable(),
  lastAuthenticatedAt: z.string().nullable(),
});
const issued = session.extend({ sessionToken: z.string().regex(/^vst_[A-Za-z0-9_-]{43}$/) });
const duplicate = z.object({ verificationSessionId: vs }).strict();
const challenge = z.object({
  deviceBindingId: db,
  challengeId: vc,
  challenge: nonce,
  expiresAt: z.string(),
});
const verified = binding.extend({
  bindingVerified: z.literal(true),
  challengeId: vc,
  status: z.literal('active'),
});
const proof = z.object({
  challengeId: vc,
  challenge: nonce,
  signature: z.string().regex(/^[A-Za-z0-9+/]{1,100}={0,2}$/),
});

export type VerifyScope = z.infer<typeof scope>;
export type CreateSessionParams = z.infer<typeof create>;
export type VerificationSession = z.infer<typeof session>;
export type CreatedSession = z.infer<typeof issued> | z.infer<typeof duplicate>;
export type DeviceBinding = z.infer<typeof binding>;
export type BindingChallenge = z.infer<typeof challenge>;
export type BindingProof = z.infer<typeof proof>;
export type VerifiedBinding = z.infer<typeof verified>;

function headers(owner: VerifyScope) {
  const { appId, externalUserId } = scope.parse(owner);
  return { 'X-Verify-App-Id': appId, 'X-Verify-User-Id': externalUserId };
}

function matches(owner: VerifyScope, value: VerifyScope) {
  return owner.appId === value.appId && owner.externalUserId === value.externalUserId;
}

function sessionOptions(id: string, owner: VerifyScope) {
  return {
    extraHeaders: headers(owner),
    castTo: session.refine(
      (s) =>
        matches(owner, s) &&
        s.verificationSessionId === id &&
        s.phoneNumberVerified === (s.status === 'verified') &&
        s.deviceBound === s.phoneNumberVerified &&
        s.deviceBound === (s.deviceBindingId !== null),
    ),
  };
}

function bindingOptions(id: string, owner: VerifyScope) {
  return {
    extraHeaders: headers(owner),
    castTo: binding.refine((b) => matches(owner, b) && b.deviceBindingId === id),
  };
}

/** Server-side operations. The mobile SDK owns start and complete. */
export class Verify extends APIResource {
  createSession(params: CreateSessionParams): Promise<CreatedSession> {
    const body = create.parse(params);
    return this._client._post('/v2/verification-sessions', {
      body,
      maxRetries: 0,
      castTo: z.union([
        issued.refine(
          (s) =>
            matches(body, s) &&
            s.platform === body.platform &&
            s.status === 'pending' &&
            !s.phoneNumberVerified &&
            !s.deviceBound &&
            !s.deviceBindingId,
        ),
        duplicate,
      ]),
    });
  }

  getSession(id: string, owner: VerifyScope): Promise<VerificationSession> {
    return this._client._get(
      '/v2/verification-sessions/' + vs.parse(id),
      sessionOptions(id, owner),
    );
  }

  cancelSession(id: string, owner: VerifyScope): Promise<VerificationSession> {
    return this._client._deleteWithResponse('/v2/verification-sessions/' + vs.parse(id), {
      ...sessionOptions(id, owner),
      maxRetries: 0,
    });
  }

  listBindings(
    owner: VerifyScope,
    after?: string,
  ): Promise<{ data: DeviceBinding[]; nextCursor: string | null }> {
    return this._client._get('/v2/device-bindings', {
      extraHeaders: headers(owner),
      query: after === undefined ? undefined : { after: db.parse(after) },
      castTo: z.object({
        data: z.array(binding.refine((b) => matches(owner, b))),
        nextCursor: db.nullable(),
      }),
    });
  }

  getBinding(id: string, owner: VerifyScope): Promise<DeviceBinding> {
    return this._client._get('/v2/device-bindings/' + db.parse(id), bindingOptions(id, owner));
  }

  revokeBinding(id: string, owner: VerifyScope): Promise<DeviceBinding> {
    return this._client._deleteWithResponse('/v2/device-bindings/' + db.parse(id), {
      ...bindingOptions(id, owner),
      maxRetries: 0,
    });
  }

  createBindingChallenge(
    id: string,
    owner: VerifyScope,
    idempotencyKey?: string,
  ): Promise<BindingChallenge> {
    return this._client._post('/v2/device-bindings/' + db.parse(id) + '/challenges', {
      extraHeaders: headers(owner),
      maxRetries: 0,
      body:
        idempotencyKey === undefined ? {} : { idempotencyKey: identifier.parse(idempotencyKey) },
      castTo: challenge.refine((c) => c.deviceBindingId === id),
    });
  }

  verifyBinding(id: string, owner: VerifyScope, input: BindingProof): Promise<VerifiedBinding> {
    const { challengeId, challenge, signature } = proof.parse(input);
    return this._client._post(
      '/v2/device-bindings/' + db.parse(id) + '/challenges/' + challengeId + '/verify',
      {
        extraHeaders: headers(owner),
        maxRetries: 0,
        body: { challenge, signature },
        castTo: verified.refine(
          (b) => matches(owner, b) && b.deviceBindingId === id && b.challengeId === challengeId,
        ),
      },
    );
  }

  /** Preview. Associates a verified device with a shared number. Never initiates a call. */
  createCallerRegistration(params: CreateCallerRegistrationParams): Promise<CallerRegistration> {
    const { deviceBindingId, sharedNumber, ...owner } = register.parse(params);
    return this._client._post(registrations, {
      extraHeaders: headers(owner),
      body: { deviceBindingId, sharedNumber },
      maxRetries: 0,
      castTo: registration.refine((r) => r.status === 'active'),
    });
  }

  getCallerRegistration(id: string, owner: VerifyScope): Promise<CallerRegistration> {
    return this._client._get(registrations + '/' + cr.parse(id), {
      extraHeaders: headers(owner),
      castTo: registration.refine((r) => r.registrationId === id),
    });
  }

  suspendCallerRegistration(id: string, owner: VerifyScope): Promise<CallerRegistration> {
    return this._client._post(registrations + '/' + cr.parse(id) + '/suspend', {
      extraHeaders: headers(owner),
      body: {},
      maxRetries: 0,
      castTo: registration.refine(
        (r) => r.registrationId === id && (r.status === 'suspended' || r.status === 'revoked'),
      ),
    });
  }

  revokeCallerRegistration(id: string, owner: VerifyScope): Promise<CallerRegistration> {
    return this._client._deleteWithResponse(registrations + '/' + cr.parse(id), {
      extraHeaders: headers(owner),
      maxRetries: 0,
      castTo: registration.refine((r) => r.registrationId === id && r.status === 'revoked'),
    });
  }
}
