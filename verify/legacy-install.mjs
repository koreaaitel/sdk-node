// 옛 이름 `@teamlearners/clawops` 얇은 패키지를 빈 폴더에 실제로 설치해, 0.x 코드가 그대로 도는지 본다.
//
// 본 패키지(@koreaaitel/sdk)와 얇은 패키지를 각각 pack 해서 함께 설치한다 — 아직 레지스트리에 없는
// 버전이라도 확인할 수 있게. `npm run build` 뒤에 돌린다.
//
//   node verify/legacy-install.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });

const packages = mkdtempSync(join(tmpdir(), 'kat-packages-'));
const app = mkdtempSync(join(tmpdir(), 'kat-legacy-app-'));
try {
  run('npm', ['pack', '--ignore-scripts', '--pack-destination', packages], root);
  run('node', [join(root, 'verify/pack-legacy.mjs'), packages], root);
  const tarballs = readdirSync(packages).map((name) => join(packages, name));
  const legacyTgz = tarballs.find((p) => p.includes('teamlearners-clawops-'));
  const mainTgz = tarballs.find((p) => p.includes('koreaaitel-sdk-'));
  if (!legacyTgz || !mainTgz) throw new Error(`tarball 이 없습니다: ${tarballs.join(', ')}`);

  writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'legacy-app', private: true }));
  // 0.x 사용자처럼 옛 이름 하나만 설치한다. 본 패키지 tarball 은 아직 레지스트리에 없는
  // 같은 버전을 대신 채우려고 함께 넘긴다
  run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', mainTgz, legacyTgz], app);

  writeFileSync(
    join(app, 'check.mjs'),
    `
import assert from 'node:assert/strict';
import ClawOps, { ClawOpsError, KAT as LegacyKAT } from '@teamlearners/clawops';
import { ClawOpsAgent } from '@teamlearners/clawops/agent';
import { createClawOpsPhoneTools, loadClawOpsIO } from '@teamlearners/clawops/agent/livekit';
import { ClawOpsMessageService, CLAWOPS_FAILURE_STATUS_CODE } from '@teamlearners/clawops/solapi';
import KAT, { KATError } from '@koreaaitel/sdk';
import { KATAgent } from '@koreaaitel/sdk/agent';
import { createKATPhoneTools, loadKATIO } from '@koreaaitel/sdk/agent/livekit';
import { KATMessageService } from '@koreaaitel/sdk/solapi';

assert.equal(ClawOps, KAT, 'default');
assert.equal(LegacyKAT, KAT, 'KAT');
assert.equal(ClawOpsError, KATError, 'ClawOpsError');
assert.equal(ClawOpsAgent, KATAgent, 'ClawOpsAgent');
assert.equal(createClawOpsPhoneTools, createKATPhoneTools, 'createClawOpsPhoneTools');
assert.equal(loadClawOpsIO, loadKATIO, 'loadClawOpsIO');
assert.equal(ClawOpsMessageService, KATMessageService, 'ClawOpsMessageService');
assert.equal(CLAWOPS_FAILURE_STATUS_CODE, 'CLAWOPS');
const client = new ClawOps({ apiKey: 'sk_test', accountId: 'AC_test' });
assert.ok(client instanceof KAT);
try { new ClawOps({ apiKey: 'sk_test', accountId: 'AC_test', baseURL: 'nope' }); assert.fail('throw'); }
catch (e) { assert.ok(e instanceof ClawOpsError, 'instanceof ClawOpsError'); }
console.log('ESM ok');
`,
  );
  writeFileSync(
    join(app, 'check.cjs'),
    `
const assert = require('node:assert/strict');
const legacy = require('@teamlearners/clawops');
const main = require('@koreaaitel/sdk');
assert.equal(legacy, main, 'CJS 모듈 객체가 같다');
assert.equal(legacy.default, main.KAT, 'default');
assert.equal(legacy.ClawOps, main.KAT, 'ClawOps');
assert.equal(legacy.ClawOpsError, main.KATError, 'ClawOpsError');
for (const path of ['/agent', '/agent/livekit', '/solapi']) {
  assert.equal(require('@teamlearners/clawops' + path), require('@koreaaitel/sdk' + path), path);
}
assert.equal(require('@teamlearners/clawops/agent').ClawOpsAgent, require('@koreaaitel/sdk/agent').KATAgent);
assert.equal(require('@teamlearners/clawops/solapi').ClawOpsMessageService, require('@koreaaitel/sdk/solapi').KATMessageService);
console.log('CJS ok');
`,
  );
  run('node', ['check.mjs'], app);
  run('node', ['check.cjs'], app);

  // 타입: 0.x 코드가 옛 이름 그대로 컴파일되는지 (ESM·CJS 해석 둘 다, node16)
  const source = `
import ClawOps, { ClawOpsError, type ClawOpsOptions } from '@teamlearners/clawops';
import { ClawOpsAgent, type ClawOpsAgentOptions } from '@teamlearners/clawops/agent';
import { loadClawOpsIO, type ClawOpsIO } from '@teamlearners/clawops/agent/livekit';
import { ClawOpsMessageService, type ClawOpsMessageServiceOptions } from '@teamlearners/clawops/solapi';
const options: ClawOpsOptions = { apiKey: 'sk', accountId: 'AC' };
const client: ClawOps = new ClawOps(options);
// 타입이 any 로 새지 않았는지 — 실제 타입이 붙어 있어야 이 줄이 오류다
// @ts-expect-error ClawOps 는 number 가 아니다
const notNumber: number = new ClawOps(options);
const service: ClawOpsMessageServiceOptions = { clawops: client, from: '070' };
new ClawOpsMessageService(service);
declare const agentOptions: ClawOpsAgentOptions;
new ClawOpsAgent(agentOptions);
const io: Promise<ClawOpsIO> = loadClawOpsIO();
function f(e: unknown) { return e instanceof ClawOpsError; }
void [io, f, notNumber];
`;
  writeFileSync(join(app, 'check-esm.mts'), source);
  writeFileSync(join(app, 'check-cjs.cts'), source);
  const tsc = join(root, 'node_modules/typescript/bin/tsc');
  run(
    'node',
    [
      tsc,
      '--noEmit',
      '--strict',
      '--skipLibCheck',
      '--module',
      'node16',
      '--moduleResolution',
      'node16',
      '--target',
      'es2022',
      '--types',
      'node',
      '--typeRoots',
      join(root, 'node_modules/@types'),
      'check-esm.mts',
      'check-cjs.cts',
    ],
    app,
  );
  console.log('types ok');
  console.log('legacy install ok');
} finally {
  rmSync(packages, { recursive: true, force: true });
  rmSync(app, { recursive: true, force: true });
}
