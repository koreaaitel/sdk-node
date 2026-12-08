/**
 * 1.0 에서 공개 이름이 `ClawOps*` → `KAT*` 로 바뀌었다. 0.x 코드가 한 줄도 안 바꿔도 동작하는지 —
 * 옛 이름이 **같은 객체**인지, 옛 환경변수가 그대로 읽히는지 — 를 여기서 지킨다.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { mkdtempSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import DefaultExport, {
  KAT,
  KATError,
  APIError,
  AgentError,
  SolapiBridgeError,
  ClawOps,
  ClawOpsError,
  type ClawOpsOptions,
  type ClawOpsErrorCode,
} from '../src/index.js';
import { KATAgent, ClawOpsAgent } from '../src/agent/index.js';
import type {
  ClawOpsAgentOptions,
  NumberlessClawOpsAgentOptions,
  KATAgentOptions,
} from '../src/agent/index.js';
import {
  createKATPhoneTools,
  createClawOpsPhoneTools,
  loadKATIO,
  loadClawOpsIO,
} from '../src/agent/livekit/index.js';
import {
  KATMessageService,
  ClawOpsMessageService,
  KAT_FAILURE_STATUS_CODE,
  CLAWOPS_FAILURE_STATUS_CODE,
} from '../src/solapi/index.js';
import {
  readyFilePaths,
  clearStaleReadyMarker,
  takeStaleClearNotice,
} from '../src/agent/deploy-checks.js';

describe('옛 이름은 새 이름과 같은 객체다', () => {
  it('. — ClawOps·ClawOpsError·기본 내보내기', () => {
    expect(ClawOps).toBe(KAT);
    expect(ClawOpsError).toBe(KATError);
    expect(DefaultExport).toBe(KAT);
  });

  it('./agent — ClawOpsAgent', () => {
    expect(ClawOpsAgent).toBe(KATAgent);
  });

  it('./agent/livekit — createClawOpsPhoneTools·loadClawOpsIO', () => {
    expect(createClawOpsPhoneTools).toBe(createKATPhoneTools);
    expect(loadClawOpsIO).toBe(loadKATIO);
  });

  it("./solapi — ClawOpsMessageService·CLAWOPS_FAILURE_STATUS_CODE('CLAWOPS')", () => {
    expect(ClawOpsMessageService).toBe(KATMessageService);
    expect(CLAWOPS_FAILURE_STATUS_CODE).toBe('CLAWOPS');
    expect(KAT_FAILURE_STATUS_CODE).toBe('CLAWOPS');
  });

  it('new ClawOps() 는 KAT 인스턴스이고, 그 반대도 맞다', () => {
    const client = new ClawOps({ apiKey: 'sk_test', accountId: 'AC_test' });
    expect(client).toBeInstanceOf(KAT);
    expect(new KAT({ apiKey: 'sk_test', accountId: 'AC_test' })).toBeInstanceOf(ClawOps);
  });

  it('catch (e) { if (e instanceof ClawOpsError) } 가 SDK 오류를 모두 잡는다', () => {
    const request = new Request('http://localhost/');
    for (const error of [
      new KATError('x'),
      new APIError('x', request),
      new AgentError('x'),
      new SolapiBridgeError('x'),
    ]) {
      try {
        throw error;
      } catch (e) {
        expect(e instanceof ClawOpsError).toBe(true);
      }
    }
  });

  it("오류 name 은 0.x 와 같은 'ClawOpsError' 다", () => {
    expect(new ClawOpsError('x').name).toBe('ClawOpsError');
    expect(new KATError('x').name).toBe('ClawOpsError');
  });

  it('class 확장도 그대로 된다', () => {
    class MyClient extends ClawOps {}
    expect(new MyClient({ apiKey: 'sk_test', accountId: 'AC_test' })).toBeInstanceOf(KAT);
  });

  it('옛 타입 이름이 새 타입과 호환된다(컴파일되면 통과)', () => {
    const options: ClawOpsOptions = { apiKey: 'sk_test', accountId: 'AC_test' };
    const code: ClawOpsErrorCode | undefined = undefined;
    const agentOptions: ClawOpsAgentOptions = {} as KATAgentOptions;
    const numberless: NumberlessClawOpsAgentOptions | undefined = undefined;
    const client: ClawOps = new KAT(options);
    expect(client).toBeInstanceOf(KAT);
    expect([code, agentOptions, numberless]).toHaveLength(3);
  });
});

const ENV_KEYS = [
  'KAT_API_KEY',
  'KAT_ACCOUNT_ID',
  'KAT_BASE_URL',
  'KAT_READY_FILE',
  'KOREAAITEL_API_KEY',
  'KOREAAITEL_ACCOUNT_ID',
  'KOREAAITEL_BASE_URL',
  'KOREAAITEL_READY_FILE',
  'CLAWOPS_API_KEY',
  'CLAWOPS_ACCOUNT_ID',
  'CLAWOPS_BASE_URL',
  'CLAWOPS_READY_FILE',
] as const;

describe('환경변수는 KAT_ → KOREAAITEL_ → CLAWOPS_ 순서로 읽는다', () => {
  const saved = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
  const clear = () => {
    for (const k of ENV_KEYS) delete process.env[k];
  };
  afterEach(() => {
    clear();
    for (const k of ENV_KEYS) if (saved[k] !== undefined) process.env[k] = saved[k];
  });

  const internals = (client: KAT) =>
    client as unknown as { _apiKey: string; _baseURL: string; _defaultAccountId: string };

  it.each([
    ['CLAWOPS_', ['CLAWOPS_'], 'clawops'],
    ['KOREAAITEL_', ['KOREAAITEL_', 'CLAWOPS_'], 'koreaaitel'],
    ['KAT_', ['KAT_', 'KOREAAITEL_', 'CLAWOPS_'], 'kat'],
  ])('%s 가 이긴다 (API 키·계정·주소)', (_winner, prefixes, expected) => {
    clear();
    for (const prefix of prefixes) {
      const tag = prefix.slice(0, -1).toLowerCase();
      process.env[`${prefix}API_KEY`] = `sk_${tag}`;
      process.env[`${prefix}ACCOUNT_ID`] = `AC_${tag}`;
      process.env[`${prefix}BASE_URL`] = `https://${tag}.example.com`;
    }
    const client = new ClawOps();
    expect(internals(client)._apiKey).toBe(`sk_${expected}`);
    expect(internals(client)._defaultAccountId).toBe(`AC_${expected}`);
    expect(internals(client)._baseURL).toBe(`https://${expected}.example.com`);
  });

  it.each([
    ['CLAWOPS_READY_FILE', ['CLAWOPS_READY_FILE']],
    ['KOREAAITEL_READY_FILE', ['KOREAAITEL_READY_FILE', 'CLAWOPS_READY_FILE']],
    ['KAT_READY_FILE', ['KAT_READY_FILE', 'KOREAAITEL_READY_FILE', 'CLAWOPS_READY_FILE']],
  ])('준비 파일 경로는 %s 가 이긴다', (winner, names) => {
    clear();
    const dir = mkdtempSync(join(tmpdir(), 'kat-legacy-'));
    for (const name of names) process.env[name] = join(dir, name);
    expect(readyFilePaths()).toEqual([join(dir, winner)]);

    writeFileSync(join(dir, winner), '');
    clearStaleReadyMarker();
    expect(existsSync(join(dir, winner))).toBe(false);
    expect(takeStaleClearNotice()).toBe(join(dir, winner));
  });

  it('준비 파일을 아무것도 지정하지 않으면 새 경로와 0.x 경로를 둘 다 쓴다', () => {
    clear();
    expect(readyFilePaths()).toEqual(['/tmp/kat-ready', '/tmp/clawops-ready']);
  });
});

describe('0.x 상수 값', () => {
  it('솔라피 기본 대체 문구 키는 0.x 와 같은 clawopsFallbackText 다', async () => {
    const m = await import('../src/solapi/index.js');
    expect(m.DEFAULT_FALLBACK_FIELD).toBe('clawopsFallbackText');
    expect(m.KAT_FALLBACK_FIELD).toBe('katFallbackText');
  });
});
