#!/usr/bin/env node
// Stop hook: runs ./scripts/check.sh before Claude ends a turn.
//
// A failing check exits 2, which sends Claude back to work with the failure as feedback.
// When the hook input says stop_hook_active is true, Claude is already continuing
// because of this hook. The hook then lets the turn end, so Claude can still stop to
// ask the owner for something only they can give (credentials, money, legal wording).
import { spawnSync } from 'node:child_process';

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  let payload = {};
  try {
    payload = JSON.parse(input || '{}');
  } catch {
    payload = {};
  }
  if (payload.stop_hook_active === true) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || payload.cwd || process.cwd();
  const result = spawnSync('bash', ['scripts/check.sh'], {
    cwd: root,
    encoding: 'utf8',
    timeout: 540_000,
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.status === 0) process.exit(0);

  const tail = `${result.stdout || ''}${result.stderr || ''}`.trim().split('\n').slice(-60).join('\n');
  const reason = result.error ? `could not run: ${result.error.message}` : `exit ${result.status}`;
  process.stderr.write(
    `./scripts/check.sh failed (${reason}). Fix it before ending the turn. ` +
      `If only the owner can unblock it, say exactly what you need and stop.\n\n${tail}\n`,
  );
  process.exit(2);
});
