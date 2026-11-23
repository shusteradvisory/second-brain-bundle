#!/usr/bin/env node
// Second brain copier. Lives in the bundle (copier/copy.js) and is never copied
// into a client repo. The fixed copy step in each client's CLAUDE.md clones the
// bundle, runs this from the client repo's root, then checks what it changed:
//   node <clone>/copier/copy.js --bundle <clone> --today YYYY-MM-DD [--first]
// Prints NEEDS YOU: and LOG: lines, and a COMMIT: line only when the copy should
// be saved. Exits 1 on any error. Never clones, commits or pushes.
// Saved formats (VERSION, copied.txt, seen.txt, wiki/choices.md) only ever gain
// fields; lines this version doesn't understand are skipped, never rewritten.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const FIRST_ASKED = args.includes('--first'); // honored only when nothing was ever copied
const TMP = opt('--bundle');
const TODAY = opt('--today') || new Date().toISOString().slice(0, 10);
let FIRST = false;
const SB = '.second-brain';
const VERSION = path.join(SB, 'VERSION'), COPIED = path.join(SB, 'copied.txt');
const NEWMD = path.join(SB, 'new.md'), SEEN = path.join(SB, 'seen.txt');
const CHOICES = path.join('wiki', 'choices.md');
const out = { log: [], needs: [], commit: null };
const log = s => out.log.push(s), needs = s => out.needs.push(s);

const read = f => { try { return fs.readFileSync(f, 'utf8'); } catch (e) { return null; } };
const hash = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const lines = f => (read(f) || '').split('\n').filter(Boolean);
function walk(dir) {
  let r = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    r = r.concat(e.isDirectory() ? walk(p) : [p]);
  }
  return r;
}


// Bundle files and where each goes. Only rules.md and skills/ are ever copied.
function plan(clone) {
  const p = [{ src: path.join(clone, 'rules.md'), dst: path.join(SB, 'rules.md'), unit: 'rules' }];
  const sk = path.join(clone, 'skills');
  if (fs.existsSync(sk)) for (const name of fs.readdirSync(sk)) {
    const d = path.join(sk, name);
    if (!fs.statSync(d).isDirectory()) continue;
    for (const f of walk(d)) if (!f.endsWith('.md')) log(`skipped ${path.relative(clone, f)}: only .md files are copied`); else p.push({ src: f, dst: path.join('.claude', 'skills', name, path.relative(d, f)), unit: name });
  }
  return p;
}

// copied.txt: "<hash> <unit> <path>" per copied file.
function loadCopied() {
  return lines(COPIED).map(l => l.split(' ')).filter(f => f.length >= 3 && /^[0-9a-f]{64}$/.test(f[0]))
    .map(([h, unit, dst]) => ({ h, unit, dst })); // extra fields and unknown lines are skipped
}

function free(p) { let q = p, n = 2; while (fs.existsSync(q)) q = p + '-' + n++; return q; }

// Move an edited (or unknown) copy aside to the client's side, never overwrite it.
function moveAside(unit, own) {
  if (unit === 'rules') {
    const to = free(path.join('wiki', `rules-edits-${TODAY}.md`));
    fs.mkdirSync('wiki', { recursive: true });
    fs.renameSync(path.join(SB, 'rules.md'), to);
    needs(`Your edits to the shared rules were kept in ${to}; Matt will sort them with you`);
    return;
  }
  const from = path.join('.claude', 'skills', unit);
  const to = free(path.join('.claude', 'skills', unit + '-own'));
  fs.renameSync(from, to);
  const sk = path.join(to, 'SKILL.md');
  let t = read(sk);
  if (t !== null) {
    const nn = path.basename(to);
    t = t.replace(/^name:.*$/m, 'name: ' + nn);
    t = t.replace(/^description:(.*)$/m, (m, d) => 'description:' + d + ' Not used by the daily run.');
    fs.writeFileSync(sk, t);
  }
  needs(own ? `Your own skill named ${unit} was kept as ${path.basename(to)}, since Matt's update has one by that name; Matt will sort it with you`
    : `Your edits to the ${unit} skill were kept in ${path.basename(to)}; Matt will sort them with you`);
}

// Changes since the last copy: any copied file whose hash no longer matches.
function editedUnits(copied) {
  const u = new Set();
  for (const c of copied) {
    if (!fs.existsSync(c.dst)) continue; // a deleted copy is simply copied again
    if (hash(c.dst) !== c.h) u.add(c.unit);
  }
  return u;
}

// CHANGES.md lines: "- <kind> <id> [pruned <date>] | <text> | <text>"
function changes(clone) {
  const r = [];
  for (const l of lines(path.join(clone, 'CHANGES.md'))) {
    const m = l.match(/^- (background|new|ask)(?: usage)? (\S+)((?: pruned \S+)?)\s*\|(.*)$/);
    if (!m) continue;
    const parts = m[4].split('|').map(s => s.trim());
    r.push({ kind: m[1], id: m[2], pruned: !!m[3].trim(), parts });
  }
  return r;
}

function updateChoices(ch) {
  let t = read(CHOICES);
  if (t === null) t = '# Choices\n\nChanges from Matt that wait for your yes. Your answers are kept here, and the bundle never changes this page.\n\n## Waiting\n\n## Answered\n';
  const asks = ch.filter(c => c.kind === 'ask');
  const ids = new Set(asks.map(a => a.id));
  let L = t.split('\n');
  const has = id => L.some(l => l.includes(id)); // any line naming the id counts, however it was rewritten
  const wi = () => L.indexOf('## Waiting'), ai = () => L.indexOf('## Answered');
  const waitingIdx = id => L.findIndex((l, i) => i > wi() && i < ai() && l.startsWith(`- ${id}:`));
  let added = 0;
  // A waiting ask already asked on an earlier day got no answer: it counts as a no.
  for (let i = ai() - 1; i > wi(); i--) {
    const m = L[i].match(/^- (\S+): asked (\d{4}-\d\d-\d\d)\./);
    if (!m || m[2] >= TODAY) continue;
    const until = (L[i].match(/Until yes: (.*)$/) || [, ''])[1];
    L.splice(i, 1);
    L.splice(ai() + 1, 0, `- ${m[1]}: no answer, ${TODAY}. Kept: ${until}`);
    log(`ask ${m[1]} got no answer: kept`);
  }
  for (const a of asks) {
    if (has(a.id)) {
      const i = waitingIdx(a.id);
      if (a.pruned && i >= 0) { // a waiting ask that left the bundle counts as no answer
        const until = (L[i].match(/Until yes: (.*)$/) || [, ''])[1];
        L.splice(i, 1);
        L.splice(ai() + 1, 0, `- ${a.id}: no answer, ${TODAY}. Kept: ${until}`);
        log(`ask ${a.id} pruned while waiting: kept`);
      }
      continue;
    }
    if (a.pruned) continue; // a brain set up after the prune starts on the new text
    if (FIRST) { L.splice(ai() + 1, 0, `- ${a.id}: yes (setup), ${TODAY}`); continue; }
    L.splice(wi() + 1, 0, `- ${a.id}: ${a.parts[0] || ''} Until yes: ${a.parts[1] || ''}`);
    added++;
  }
  // Rollback: drop a waiting ask whose id the bundle no longer has at all.
  for (let i = L.length - 1; i > wi(); i--) {
    if (i >= ai()) continue;
    const m = L[i].match(/^- (\S+):/);
    if (m && !ids.has(m[1])) { L.splice(i, 1); log(`ask ${m[1]} dropped: not in this release`); }
  }
  fs.mkdirSync('wiki', { recursive: true });
  fs.writeFileSync(CHOICES, L.join('\n'));
  if (added) log(`${added} new change(s) waiting for the owner's yes`);
}

function updateNew(ch) {
  const seen = new Set(lines(SEEN));
  let add = '';
  for (const c of ch.filter(c => c.kind === 'new')) {
    if (seen.has(c.id)) continue;
    seen.add(c.id);
    if (!FIRST) add += `New: ${c.parts[0] || ''}\n`;
  }
  fs.writeFileSync(SEEN, [...seen].join('\n') + (seen.size ? '\n' : ''));
  if (add) fs.appendFileSync(NEWMD, add);
}

function main() {
  fs.mkdirSync(SB, { recursive: true });
  const copied = loadCopied();
  FIRST = FIRST_ASKED && !copied.length;
  if (FIRST_ASKED && copied.length) log('--first ignored: this brain already has a copy');
  if (!copied.length && !FIRST) {
    needs("The update step from Matt was never installed; tell Matt");
    return;
  }
  if (!TMP || !fs.existsSync(path.join(TMP, '.git'))) throw new Error('no --bundle clone given');
  const commit = execFileSync('git', ['-C', TMP, 'rev-parse', 'HEAD']).toString().trim();
  const rules = read(path.join(TMP, 'rules.md'));
  if (!rules || !rules.trim()) {
    log(`copy step: bundle ${commit.slice(0, 7)} has no rules; changed nothing`);
    return;
  }

  // Every morning: move aside any copy someone edited, so it surfaces now.
  const edited = editedUnits(copied);
  for (const u of edited) moveAside(u);

  const p = plan(TMP);
  const units = new Set(p.map(x => x.unit));
  // A bundle unit this brain never had a copy of (first copy, or a skill new in
  // this release): anything already at its path that differs goes aside first.
  const known = new Set(copied.map(c => c.unit));
  for (const u of units) {
    if (known.has(u)) continue;
    const files = p.filter(x => x.unit === u);
    const dir = u === 'rules' ? null : path.join('.claude', 'skills', u);
    const present = u === 'rules' ? fs.existsSync(files[0].dst) : fs.existsSync(dir);
    const same = files.every(x => fs.existsSync(x.dst) && hash(x.dst) === hash(x.src)) &&
      (u === 'rules' || walk(dir).length === files.length);
    if (present && !same) moveAside(u, !FIRST);
  }
  // Folders the bundle no longer lists: remove only unedited copies.
  for (const u of new Set(copied.map(c => c.unit))) {
    if (units.has(u) || u === 'rules' || edited.has(u)) continue;
    const d = path.join('.claude', 'skills', u);
    const sk = read(path.join(d, 'SKILL.md')) || '';
    if (sk.includes('Copied from shusteradvisory/second-brain-bundle')) {
      fs.rmSync(d, { recursive: true, force: true });
      log(`removed skill ${u}: no longer in the bundle`);
    }
  }
  // Copy. A unit is replaced whole so no stale file is left inside it.
  for (const u of units) if (u !== 'rules') fs.rmSync(path.join('.claude', 'skills', u), { recursive: true, force: true });
  const rec = [];
  for (const x of p) {
    fs.mkdirSync(path.dirname(x.dst), { recursive: true });
    fs.copyFileSync(x.src, x.dst);
    rec.push(`${hash(x.dst)} ${x.unit} ${x.dst}`);
  }
  fs.writeFileSync(COPIED, rec.join('\n') + '\n');

  const old = lines(VERSION)[0];
  const ch2 = changes(TMP);
  updateChoices(ch2);
  updateNew(ch2);
  fs.writeFileSync(VERSION, `${commit}\n${TODAY}\n`);
  out.commit = 'Bundle ' + commit.slice(0, 7);
  log(old === commit ? `copy step: bundle ${commit.slice(0, 7)} unchanged` :
    `copy step: bundle ${old ? old.slice(0, 7) : 'none'} to ${commit.slice(0, 7)}`);
}

let code = 0;
try { main(); } catch (e) { log('copier failed: ' + e.message); code = 1; out.commit = null; }
for (const l of out.needs) console.log('NEEDS YOU: ' + l);
for (const l of out.log) console.log('LOG: ' + l);
if (out.commit) console.log('COMMIT: ' + out.commit);
process.exit(code);
