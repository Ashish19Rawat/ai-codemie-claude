#!/usr/bin/env node
// PostToolUse (Write|Edit): after a code file changes, run ESLint --fix on JavaScript and mark that code changed.
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');

const CODE_DIRS = new Set(['src', 'tests', 'playwright']);
const CODE_EXT = /\.(js|mjs|cjs|ts)$/;
const LINT_EXT = /\.(js|mjs|cjs)$/;

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0);
  }
  const file = (input.tool_input || {}).file_path;
  if (!file) process.exit(0);

  const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
  const abs = path.resolve(root, file);
  const rel = path.relative(root, abs).split(path.sep);
  if (!CODE_DIRS.has(rel[0]) || !CODE_EXT.test(abs)) process.exit(0);

  try {
    fs.writeFileSync(path.join(os.tmpdir(), `claude-touched-${input.session_id || 'default'}`), rel.join('/'));
  } catch {
    // marker is best effort
  }

  const eslint = path.join(root, 'node_modules', 'eslint', 'bin', 'eslint.js');
  if (!LINT_EXT.test(abs) || !fs.existsSync(eslint) || !fs.existsSync(abs)) process.exit(0);

  const r = cp.spawnSync(process.execPath, [eslint, '--fix', abs], { cwd: root, encoding: 'utf8', timeout: 60000 });
  if (r.status === 1) {
    process.stderr.write(`ESLint --fix left problems in ${rel.join('/')}:\n${r.stdout}${r.stderr}`);
    process.exit(2);
  }
  process.exit(0);
});
