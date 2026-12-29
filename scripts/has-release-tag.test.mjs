import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const script = join(import.meta.dirname, 'has-release-tag.mjs');

let repo;
const git = (...args) =>
  execFileSync(
    // eslint-disable-next-line sonarjs/no-os-command-from-path -- git del entorno de desarrollo o del runner
    'git',
    ['-c', 'user.name=prueba', '-c', 'user.email=prueba@example.test', '-c', 'commit.gpgsign=false']
      .concat(['-c', 'tag.gpgsign=false', '-c', 'core.hooksPath=none'])
      .concat(args),
    { cwd: repo, stdio: 'pipe' },
  );
const commit = () => git('commit', '--allow-empty', '-m', 'chore: base');
const exitCode = () => spawnSync(process.execPath, [script], { cwd: repo }).status;

describe('primera versión publicada', () => {
  beforeEach(() => {
    repo = mkdtempSync(join(tmpdir(), 'release-tag-'));
    git('init', '--initial-branch=master');
    commit();
  });
  afterEach(() => rmSync(repo, { recursive: true, force: true }));

  it('sin tags de versión frena el release', () => {
    git('tag', 'marca-interna');

    expect(exitCode()).toBe(1);
  });

  it('con el tag v0.1.0 alcanzable deja seguir al release', () => {
    git('tag', 'v0.1.0');
    commit();

    expect(exitCode()).toBe(0);
  });

  it('ignora un tag de versión de una rama que no está integrada', () => {
    git('checkout', '-b', 'otra');
    commit();
    git('tag', 'v0.1.0');
    git('checkout', 'master');

    expect(exitCode()).toBe(1);
  });

  it('el workflow de release consulta el tag antes de semantic-release', () => {
    const workflow = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8');

    const guard = workflow.indexOf('node scripts/has-release-tag.mjs');

    expect(guard).toBeGreaterThan(-1);
    expect(guard).toBeLessThan(workflow.indexOf('pnpm exec semantic-release'));
  });
});
