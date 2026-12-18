// Server only. The application authenticates the user and sets appId and externalUserId.
import { KAT } from '@koreaaitel/sdk';

export async function createSession(client, { appId, externalUserId }, input) {
  const { platform, phoneNumber, keyFingerprint, idempotencyKey } = input;
  const result = await client.verify.createSession({
    appId,
    externalUserId,
    platform,
    phoneNumber,
    keyFingerprint,
    idempotencyKey,
  });
  const { verificationSessionId, sessionToken } = result;
  return sessionToken ? { verificationSessionId, sessionToken } : { verificationSessionId };
}

// Use a fixed registered URL and the complete form. Reject duplicate form keys before parsing.
// Persist the returned key and a reconciliation job together in one database transaction.
export function eventKey(client, config, params, signature) {
  const { url, signingKey, accountId, appId } = config;
  if (!url || !signingKey || !signature || !accountId || !appId)
    throw new Error('Missing configuration');
  client.webhooks.verify({ url, signingKey, params, signature });
  if (params.AccountId !== accountId || params.AppId !== appId) throw new Error('Wrong scope');
  const event = params.Event;
  if (
    /^verification_session\.(verified|expired|failed|canceled)$/.test(event) &&
    /^VS_[a-f0-9]{32}$/.test(params.VerificationSessionId)
  ) {
    return JSON.stringify([accountId, appId, params.VerificationSessionId, event]);
  }
  if (
    /^device_binding\.(created|revoked|expired|suspended|verified)$/.test(event) &&
    /^DB_[a-f0-9]{32}$/.test(params.DeviceBindingId) &&
    /^BE_[a-f0-9]{32}$/.test(params.BindingEventId)
  ) {
    return JSON.stringify([accountId, appId, params.BindingEventId]);
  }
  throw new Error('Unexpected event');
}

export function serverClient() {
  return new KAT({ maxRetries: 0, timeout: 15000 });
}
