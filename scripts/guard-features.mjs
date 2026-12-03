#!/usr/bin/env node
// Guards features.json, the project's definition of done (docs/BRIEF.md section 3).
//
// Compared with the copy on main (the baseline only the owner moves, by merging),
// the working copy may change nothing but `passes` and `evidence`. The guard fails when:
//   - an entry on main was removed, or any of its other fields changed;
//   - an entry was added outside main;
//   - an entry is malformed, or its id is duplicated;
//   - an entry is marked passing with no evidence.
//
// Usage:
//   node scripts/guard-features.mjs                     run the guard (exit 1 on failure)
//   node scripts/guard-features.mjs --open <phase>      print how many entries of that phase are not passing
//   node scripts/guard-features.mjs --open <phase> --verbose   also list them
//
// The baseline ref defaults to origin/main, then main; if neither exists the guard fails.
// Set GUARD_BASE to override (CI sets it to the pull request's base branch).
// `--open` runs the full guard first and exits 1 if it fails.

import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// GUARD_ROOT lets CI run main's copy of this script against the pull request's files.
const root = process.env.GUARD_ROOT ? path.resolve(process.env.GUARD_ROOT) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'features.json';
const KEYS = ['id', 'phase', 'workstream', 'description', 'steps', 'passes', 'evidence'];
const FROZEN = ['phase', 'workstream', 'description', 'steps'];
const WORKSTREAMS = new Set('ABCDEFGHIJK'.split(''));

function load(text, label) {
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    throw new Error(`${label} is not valid JSON: ${e.message}`);
  }
  if (!Array.isArray(data)) throw new Error(`${label} must be a JSON array of entries`);
  return data;
}

function validate(entries) {
  const problems = [];
  const seen = new Set();
  entries.forEach((e, i) => {
    const where = `entry ${i}${e && e.id ? ` (${e.id})` : ''}`;
    if (!e || typeof e !== 'object' || Array.isArray(e)) {
      problems.push(`${where}: not an object`);
      return;
    }
    const keys = Object.keys(e);
    const missing = KEYS.filter((k) => !(k in e));
    const extra = keys.filter((k) => !KEYS.includes(k));
    if (missing.length) problems.push(`${where}: missing ${missing.join(', ')}`);
    if (extra.length) problems.push(`${where}: unexpected field ${extra.join(', ')}`);
    if (typeof e.id !== 'string' || !/^[A-Z]+-?[0-9]{2}[a-z]?$/.test(e.id)) problems.push(`${where}: id must look like D04 or INV-10a`);
    if (seen.has(e.id)) problems.push(`${where}: duplicate id`);
    seen.add(e.id);
    if (!Number.isInteger(e.phase) || e.phase < 0 || e.phase > 9) problems.push(`${where}: phase must be an integer 0-9`);
    if (!WORKSTREAMS.has(e.workstream)) problems.push(`${where}: workstream must be one of A-K`);
    if (typeof e.description !== 'string' || !e.description.trim()) problems.push(`${where}: description is empty`);
    if (!Array.isArray(e.steps) || !e.steps.length || e.steps.some((s) => typeof s !== 'string' || !s.trim())) {
      problems.push(`${where}: steps must be a non-empty list of strings`);
    }
    if (typeof e.passes !== 'boolean') problems.push(`${where}: passes must be true or false`);
    if (typeof e.evidence !== 'string') problems.push(`${where}: evidence must be a string`);
    if (e.passes === true && typeof e.evidence === 'string' && !e.evidence.trim()) {
      problems.push(`${where}: marked passing with no evidence`);
    }
  });
  return problems;
}

function refExists(ref) {
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], { cwd: root, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

// The baseline is features.json on main. A missing ref is an error, not a reason to skip
// the comparison: a shallow or single-branch clone must fetch main first. Only when main
// exists but does not hold features.json yet (before the phase 0 merge) is the format the
// only check.
function baseline() {
  const refs = process.env.GUARD_BASE ? [process.env.GUARD_BASE] : ['origin/main', 'main'];
  const ref = refs.find(refExists);
  if (!ref) {
    throw new Error(
      `baseline ${refs.join(' or ')} not found. Run \`git fetch origin main\` (CI needs fetch-depth: 0) or set GUARD_BASE.`,
    );
  }
  let text;
  try {
    text = execFileSync('git', ['show', `${ref}:${FILE}`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return { ref, entries: null };
  }
  return { ref, entries: load(text, `${FILE} on ${ref}`) };
}

function compare(base, current) {
  const problems = [];
  const byId = new Map(current.map((e) => [e.id, e]));
  const baseIds = new Set(base.map((e) => e.id));
  for (const b of base) {
    const c = byId.get(b.id);
    if (!c) {
      problems.push(`${b.id}: removed (it exists on main)`);
      continue;
    }
    for (const k of FROZEN) {
      if (JSON.stringify(b[k]) !== JSON.stringify(c[k])) problems.push(`${b.id}: ${k} changed (only passes and evidence may change)`);
    }
  }
  for (const c of current) {
    if (!baseIds.has(c.id)) problems.push(`${c.id}: added outside main (propose new entries in docs/DECISIONS.md)`);
  }
  return problems;
}

function main() {
  const file = path.join(root, FILE);
  if (!existsSync(file)) {
    console.error(`guard-features: ${FILE} is missing`);
    process.exit(1);
  }
  const current = load(readFileSync(file, 'utf8'), FILE);

  const problems = validate(current);
  const base = baseline();
  if (base.entries) {
    problems.push(...compare(base.entries, current));
  } else {
    console.error(`guard-features: no ${FILE} on ${base.ref} yet, so only the format was checked`);
  }

  if (problems.length) {
    console.error(`guard-features: ${problems.length} problem(s) in ${FILE}${base.entries ? ` compared with ${base.ref}` : ''}`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }

  // --open counts only after the file passed the guard, so a goal condition cannot be met
  // by marking entries passing without evidence or by rewriting them.
  const args = process.argv.slice(2);
  const openAt = args.indexOf('--open');
  if (openAt !== -1) {
    const phase = Number(args[openAt + 1]);
    if (!Number.isInteger(phase)) {
      console.error('usage: guard-features.mjs --open <phase> [--verbose]');
      process.exit(2);
    }
    const open = current.filter((e) => e.phase === phase && e.passes !== true);
    console.log(String(open.length));
    if (args.includes('--verbose')) for (const e of open) console.log(`${e.id}  ${e.description}`);
    return;
  }

  const passing = current.filter((e) => e.passes).length;
  console.log(`guard-features: ok, ${current.length} entries, ${passing} passing${base.entries ? `, matches ${base.ref}` : ''}`);
}

try {
  main();
} catch (e) {
  console.error(`guard-features: ${e.message}`);
  process.exit(1);
}
