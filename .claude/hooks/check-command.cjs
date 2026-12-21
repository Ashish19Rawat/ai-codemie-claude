#!/usr/bin/env node
// PreToolUse (Bash|PowerShell): decide whether a command may run. deny = blocked, ask = user must confirm.
const RULES = [
  { re: /--no-verify|--no-gpg-sign/, decision: 'deny', reason: 'Skipping git hooks or signing is not allowed (CLAUDE.md).' },
  { re: /git\s+push\b[^\n]*(--force|--force-with-lease|\s-f(\s|$))/, decision: 'deny', reason: 'Force push is not allowed.' },
  { re: /git\s+add\s+(-A\b|--all\b|\.(\s|$))/, decision: 'deny', reason: 'Stage specific files by name, never "git add -A" or "git add ." (CLAUDE.md).' },
  { re: /git\s+init\b/, decision: 'ask', reason: 'This folder is not a git repository. Initializing one needs your approval.' },
  { re: /git\s+commit\b/, decision: 'ask', reason: 'Committing needs explicit approval (CLAUDE.md).' },
  { re: /git\s+push\b/, decision: 'ask', reason: 'Pushing needs explicit approval (CLAUDE.md).' },
  { re: /\bgh\s+pr\s+(create|merge|edit|close|comment)\b/, decision: 'ask', reason: 'Creating or changing a pull request needs explicit approval.' },
  { re: /git\s+(reset\s+--hard|clean\s+-\w*f|checkout\s+\.|restore\s+\.)/, decision: 'ask', reason: 'This can discard uncommitted work.' },
  { re: /\brm\s+-\w*r\w*f|\brm\s+-\w*f\w*r|Remove-Item[^\n]*-Recurse[^\n]*-Force/i, decision: 'ask', reason: 'Recursive force delete needs your confirmation.' },
  { re: /\bplaywright\s+test\b|npm\s+(run\s+)?test:api\b|npx\s+(--\S+\s+)*playwright\b/, decision: 'ask', reason: 'Do not run Playwright until you give explicit permission (CLAUDE.md).' },
];

function respond(decision, reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: decision, permissionDecisionReason: reason },
    })
  );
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
  const command = String((input.tool_input || {}).command || '');
  for (const rule of RULES) {
    if (rule.re.test(command)) respond(rule.decision, rule.reason);
  }
  process.exit(0);
});
