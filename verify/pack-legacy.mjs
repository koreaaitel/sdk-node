// 옛 npm 이름 `@teamlearners/clawops` 의 얇은 패키지를 만든다.
//
// 1.0 부터 본 패키지는 `@koreaaitel/sdk` 하나다. 그래도 `npm install @teamlearners/clawops` 와
// `import ... from '@teamlearners/clawops'` 를 그대로 둔 프로젝트가 계속 새 버전을 받도록,
// 같은 버전의 `@koreaaitel/sdk` 에 **정확히** 의존하고 모든 진입점을 그대로 다시 내보내는
// 패키지를 발행 시점에 만든다. 코드는 한 벌이라 `import ClawOps from '@teamlearners/clawops'` 와
// `import KAT from '@koreaaitel/sdk'` 는 같은 객체다(instanceof 가 맞는다).
//
// 0.x 의 verify/pack-koreaaitel.mjs(@teamlearners/clawops → @koreaaitel/sdk 별칭)를 방향만 뒤집었다.
//
//   node verify/pack-legacy.mjs <tarball 을 둘 폴더>
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LEGACY_NAME = '@teamlearners/clawops';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const destination = resolve(process.argv[2] ?? '.');
mkdirSync(destination, { recursive: true });

const main = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const target = main.name; // @koreaaitel/sdk

// 본 패키지의 exports 를 그대로 따른다 — 진입점이 늘면 여기도 따라 는다
const entries = Object.keys(main.exports).map((key) => ({
  key,
  // '.' → 'dist/index', './agent/livekit' → 'dist/agent/livekit/index'
  base: key === '.' ? 'dist/index' : `dist/${key.slice(2)}/index`,
  specifier: key === '.' ? target : `${target}/${key.slice(2)}`,
}));

// 기본 내보내기는 본 패키지에서 `.` 만 있다(0.x 와 같다)
const hasDefault = (key) => key === '.';

const staging = mkdtempSync(join(tmpdir(), 'teamlearners-clawops-'));
try {
  const write = (path, text) => {
    const full = join(staging, path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text);
  };

  const exportsMap = {};
  for (const { key, base, specifier } of entries) {
    const esm =
      `export * from '${specifier}';\n` +
      (hasDefault(key) ? `export { default } from '${specifier}';\n` : '');
    write(`${base}.js`, esm);
    write(`${base}.d.ts`, esm);
    write(`${base}.d.cts`, esm);
    // 같은 객체를 그대로 넘긴다 — `.default` 도 본 패키지의 CJS 가 이미 갖고 있다
    write(`${base}.cjs`, `module.exports = require('${specifier}');\n`);
    exportsMap[key] = {
      import: { types: `./${base}.d.ts`, default: `./${base}.js` },
      require: { types: `./${base}.d.cts`, default: `./${base}.cjs` },
    };
  }

  const manifest = {
    name: LEGACY_NAME,
    version: main.version,
    description:
      `${target} 의 옛 이름입니다. 같은 버전의 ${target} 를 그대로 다시 내보내므로 기존 코드는 ` +
      `바꾸지 않아도 동작합니다. 새 프로젝트는 ${target} 를 쓰세요.`,
    homepage: main.homepage,
    type: 'module',
    exports: exportsMap,
    main: './dist/index.cjs',
    module: './dist/index.js',
    types: './dist/index.d.ts',
    files: ['dist'],
    engines: main.engines,
    // 정확히 같은 버전 — 두 이름이 서로 다른 코드를 가리키는 일이 없게
    dependencies: { [target]: main.version },
    // pnpm 처럼 엄격한 설치에서도 앱에 깐 선택 의존성(solapi, @livekit/agents …)이
    // 본 패키지까지 닿도록 그대로 이어 준다
    peerDependencies: main.peerDependencies,
    peerDependenciesMeta: main.peerDependenciesMeta,
    keywords: main.keywords,
    license: main.license,
    repository: main.repository,
  };
  write('package.json', JSON.stringify(manifest, null, 2) + '\n');
  copyFileSync(join(root, 'LICENSE'), join(staging, 'LICENSE'));
  write(
    'README.md',
    `# ${LEGACY_NAME}\n\n` +
      `**이 패키지는 [\`${target}\`](https://www.npmjs.com/package/${target}) 로 이름이 바뀌었습니다.**\n\n` +
      `\`${LEGACY_NAME}@${main.version}\` 는 \`${target}@${main.version}\` 를 그대로 다시 내보냅니다. ` +
      '설치 명령·import 경로·클래스 이름(`ClawOps`, `ClawOpsAgent` …)을 하나도 바꾸지 않아도 계속 동작하고, ' +
      '새 버전도 같은 번호로 함께 나옵니다.\n\n' +
      '```ts\n' +
      `import ClawOps from '${LEGACY_NAME}';            // 계속 동작\n` +
      `import { ClawOpsAgent } from '${LEGACY_NAME}/agent'; // 계속 동작\n` +
      '```\n\n' +
      `새 프로젝트는 \`${target}\` 와 새 이름(\`KAT\`, \`KATAgent\` …)을 권장합니다.\n\n` +
      '```bash\n' +
      `npm install ${target}\n` +
      '```\n\n' +
      '```ts\n' +
      `import KAT from '${target}';\n` +
      `import { KATAgent } from '${target}/agent';\n` +
      '```\n\n' +
      `문서: ${main.homepage} · 소스: https://github.com/koreaaitel/sdk-node\n`,
  );

  execFileSync('npm', ['pack', '--ignore-scripts', '--pack-destination', destination], {
    cwd: staging,
    stdio: 'inherit',
  });
} finally {
  rmSync(staging, { recursive: true, force: true });
}
