#!/usr/bin/env node
// Stop: if code under src/, tests/ or playwright/ changed this session, run lint and Jest. Never runs Playwright.
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');

const STEPS = ['lint', 'test'];

function notify(message) {
  process.stdout.write(JSON.stringify({ systemMessage: message }));
  process.exit(0);
}

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0);
  }
  if (input.stop_hook_active) process.exit(0);

  const marker = path.join(os.tmpdir(), `claude-touched-${input.session_id || 'default'}`);
  if (!fs.existsSync(marker)) process.exit(0);

  const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
  const pkgPath = path.join(root, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    fs.rmSync(marker, { force: true });
    notify('Verification skipped: no package.json yet.');
  }
  if (!fs.existsSync(path.join(root, 'node_modules'))) {
    notify('Verification not run: dependencies are not installed (run npm install).');
  }

  let scripts = {};
  try {
    scripts = JSON.parse(fs.readFileSync(pkgPath, 'utf8')).scripts || {};
  } catch {
    notify('Verification not run: package.json could not be parsed.');
  }

  const ran = [];
  for (const step of STEPS) {
    if (!scripts[step]) continue;
    const r = cp.spawnSync(`npm run ${step} --silent`, { cwd: root, shell: true, encoding: 'utf8', timeout: 300000 });
    ran.push(step);
    if (r.status !== 0) {
      const out = `${r.stdout || ''}${r.stderr || ''}`.split('\n').slice(-40).join('\n');
      process.stderr.write(`Verification failed at "npm run ${step}" (exit ${r.status}):\n${out}\n`);
      process.exit(2);
    }
  }
  fs.rmSync(marker, { force: true });
  notify(ran.length ? `Verification passed: ${ran.join(', ')}.` : 'Verification skipped: package.json has no lint or test script.');
});
