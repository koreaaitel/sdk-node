import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { KAT } from '../src/client.js';
import { KATError } from '../src/error.js';
import { Calls } from '../src/resources/calls.js';
import { Messages } from '../src/resources/messages.js';
import { Numbers } from '../src/resources/numbers.js';
import { WebhookLogs } from '../src/resources/webhook-logs.js';
import { Webhooks } from '../src/webhooks.js';
import { AccountContext } from '../src/resources/accounts.js';

function mockFetch(): typeof fetch {
  return vi.fn().mockResolvedValue(
    new Response(JSON.stringify({}), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
}

describe('KAT client', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.KAT_API_KEY;
    delete process.env.KAT_ACCOUNT_ID;
    delete process.env.KAT_BASE_URL;
    delete process.env.CLAWOPS_API_KEY;
    delete process.env.CLAWOPS_ACCOUNT_ID;
    delete process.env.CLAWOPS_BASE_URL;
    delete process.env.KOREAAITEL_API_KEY;
    delete process.env.KOREAAITEL_ACCOUNT_ID;
    delete process.env.KOREAAITEL_BASE_URL;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  describe('initialization', () => {
    it('creates client with apiKey and accountId', () => {
      const client = new KAT({
        apiKey: 'sk_test_123',
        accountId: 'AC_test_456',
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });

      expect(client).toBeInstanceOf(KAT);
    });

    it('throws KATError when apiKey is missing', () => {
      expect(
        () =>
          new KAT({
            accountId: 'AC_test',
            fetch: mockFetch(),
            baseURL: 'http://localhost:3000',
          }),
      ).toThrow(KATError);
    });

    it('throws KATError when accountId is missing', () => {
      expect(
        () =>
          new KAT({
            apiKey: 'sk_test',
            fetch: mockFetch(),
            baseURL: 'http://localhost:3000',
          }),
      ).toThrow(KATError);
    });

    it('throws when both apiKey and accountId are missing', () => {
      expect(
        () => new KAT({ fetch: mockFetch(), baseURL: 'http://localhost:3000' }),
      ).toThrow(KATError);
    });
  });

  describe('environment variable fallback', () => {
    it('reads apiKey from CLAWOPS_API_KEY env var', () => {
      process.env.CLAWOPS_API_KEY = 'sk_env_key';
      process.env.CLAWOPS_ACCOUNT_ID = 'AC_env_account';

      const client = new KAT({
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });
      expect(client).toBeInstanceOf(KAT);
    });

    it('reads accountId from CLAWOPS_ACCOUNT_ID env var', () => {
      process.env.CLAWOPS_API_KEY = 'sk_env_key';
      process.env.CLAWOPS_ACCOUNT_ID = 'AC_env_account';

      const client = new KAT({
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });
      expect(client).toBeInstanceOf(KAT);
    });

    it('reads KAT_* env vars before KOREAAITEL_* and CLAWOPS_*', async () => {
      process.env.KAT_API_KEY = 'sk_kat_key';
      process.env.KAT_ACCOUNT_ID = 'AC_kat_account';
      process.env.KAT_BASE_URL = 'http://localhost:4100';
      process.env.KOREAAITEL_API_KEY = 'sk_new_key';
      process.env.KOREAAITEL_ACCOUNT_ID = 'AC_new_account';
      process.env.CLAWOPS_API_KEY = 'sk_old_key';
      process.env.CLAWOPS_ACCOUNT_ID = 'AC_old_account';
      process.env.CLAWOPS_BASE_URL = 'http://localhost:4200';
      let seenUrl = '';
      let seenAuth = '';
      const client = new KAT({
        fetch: (async (url: string, init?: RequestInit) => {
          seenUrl = String(url);
          seenAuth = new Headers(init?.headers).get('authorization') ?? '';
          return new Response(JSON.stringify({ data: [], meta: {} }), { status: 200, headers: { 'content-type': 'application/json' } });
        }) as typeof fetch,
      });
      await client.calls.list().catch(() => undefined);
      expect(seenUrl).toContain('http://localhost:4100');
      expect(seenUrl).toContain('AC_kat_account');
      expect(seenAuth).toBe('Bearer sk_kat_key');
    });

    it('reads KOREAAITEL_* env vars before CLAWOPS_*', async () => {
      process.env.KOREAAITEL_API_KEY = 'sk_new_key';
      process.env.KOREAAITEL_ACCOUNT_ID = 'AC_new_account';
      process.env.CLAWOPS_API_KEY = 'sk_old_key';
      process.env.CLAWOPS_ACCOUNT_ID = 'AC_old_account';
      let seenUrl = '';
      let seenAuth = '';
      const client = new KAT({
        fetch: (async (url: string, init?: RequestInit) => {
          seenUrl = String(url);
          seenAuth = new Headers(init?.headers).get('authorization') ?? '';
          return new Response(JSON.stringify({ data: [], meta: {} }), { status: 200, headers: { 'content-type': 'application/json' } });
        }) as typeof fetch,
        baseURL: 'http://localhost:3000',
      });
      await client.calls.list().catch(() => undefined);
      expect(seenUrl).toContain('AC_new_account');
      expect(seenAuth).toBe('Bearer sk_new_key');
    });

    it('options override env vars', () => {
      process.env.CLAWOPS_API_KEY = 'sk_env_key';
      process.env.CLAWOPS_ACCOUNT_ID = 'AC_env_account';

      // Should not throw because options take precedence
      const client = new KAT({
        apiKey: 'sk_option_key',
        accountId: 'AC_option_account',
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });
      expect(client).toBeInstanceOf(KAT);
    });

    it('reads baseURL from CLAWOPS_BASE_URL env var', () => {
      process.env.CLAWOPS_API_KEY = 'sk_test';
      process.env.CLAWOPS_ACCOUNT_ID = 'AC_test';
      process.env.CLAWOPS_BASE_URL = 'http://localhost:8080';

      const client = new KAT({ fetch: mockFetch() });
      expect(client).toBeInstanceOf(KAT);
    });
  });

  describe('resource getters', () => {
    let client: KAT;

    beforeEach(() => {
      client = new KAT({
        apiKey: 'sk_test',
        accountId: 'AC_test',
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });
    });

    it('calls getter returns Calls instance', () => {
      expect(client.calls).toBeInstanceOf(Calls);
    });

    it('messages getter returns Messages instance', () => {
      expect(client.messages).toBeInstanceOf(Messages);
    });

    it('numbers getter returns Numbers instance', () => {
      expect(client.numbers).toBeInstanceOf(Numbers);
    });

    it('webhookLogs getter returns WebhookLogs instance', () => {
      expect(client.webhookLogs).toBeInstanceOf(WebhookLogs);
    });

    it('webhooks getter returns Webhooks instance', () => {
      expect(client.webhooks).toBeInstanceOf(Webhooks);
    });

    it('each call to getter creates a new instance', () => {
      const calls1 = client.calls;
      const calls2 = client.calls;
      expect(calls1).not.toBe(calls2);
      expect(calls1).toBeInstanceOf(Calls);
    });
  });

  describe('accounts()', () => {
    it('returns AccountContext for the given accountId', () => {
      const client = new KAT({
        apiKey: 'sk_test',
        accountId: 'AC_default',
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });

      const ctx = client.accounts('AC_other');
      expect(ctx).toBeInstanceOf(AccountContext);
    });

    it('AccountContext has resource getters', () => {
      const client = new KAT({
        apiKey: 'sk_test',
        accountId: 'AC_default',
        fetch: mockFetch(),
        baseURL: 'http://localhost:3000',
      });

      const ctx = client.accounts('AC_other');
      expect(ctx.calls).toBeInstanceOf(Calls);
      expect(ctx.messages).toBeInstanceOf(Messages);
      expect(ctx.numbers).toBeInstanceOf(Numbers);
      expect(ctx.webhookLogs).toBeInstanceOf(WebhookLogs);
    });
  });
});
