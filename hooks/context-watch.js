#!/usr/bin/env node
// Runs before each message. When the conversation reaches 400k tokens with a warm
// cache, and again every 100k after, it adds one line telling Claude to update
// wiki/where-we-left-off.md. Always exits 0 and fails silent.
// Master copy in shusteradvisory/second-brain-bundle hooks/. The bundle's copy step
// never copies it: it is installed and updated only in a prompt run with the client.
const fs = require('fs');
const os = require('os');
const path = require('path');

const WARN_AT = 400000;   // tokens: update the page once the conversation reaches this, while the cache is warm (D23)
const WARN_STEP = 100000; // tokens: speak again only after this much further growth
const TTL_MIN = { '1h': 60, '5m': 5 };
const TAIL_STEPS = [1, 4, 16].map(m => m * 1024 * 1024);

function readTail(file, bytes) {
  const fd = fs.openSync(file, 'r');
  try {
    const size = fs.fstatSync(fd).size;
    const len = Math.min(size, bytes);
    const buf = Buffer.alloc(len);
    fs.readSync(fd, buf, 0, len, size - len);
    const text = buf.toString('utf8');
    return size > len ? text.slice(text.indexOf('\n') + 1) : text;
  } finally { fs.closeSync(fd); }
}

function lastTurn(text) {
  const lines = text.split('\n');
  let found = null, tier = null;
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!lines[i]) continue;
    let d; try { d = JSON.parse(lines[i]); } catch (e) { continue; }
    const m = d && d.message;
    if (!d || d.isSidechain || !m || m.role !== 'assistant' || !m.usage || !d.timestamp) continue;
    const u = m.usage, cc = u.cache_creation || {};
    const t = (cc.ephemeral_1h_input_tokens || 0) > 0 ? '1h' : (cc.ephemeral_5m_input_tokens || 0) > 0 ? '5m' : null;
    if (!found) {
      const ctx = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
      const ts = Date.parse(d.timestamp);
      if (!isFinite(ts) || !ctx) continue;
      found = { ctx, ts };
    }
    if (t) { tier = t; break; }
    if (i < lines.length - 400) break;
  }
  if (!found) return null;
  found.tier = tier || '5m';
  return found;
}

function note(input, nowMs) {
  if (!input || !input.transcript_path) return '';
  let t = null;
  for (const bytes of TAIL_STEPS) { t = lastTurn(readTail(input.transcript_path, bytes)); if (t) break; }
  if (!t) return '';
  const k = n => Math.round(n / 1000) + 'k';
  const sid = String(input.session_id || 'nosession').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 64);
  const sp = path.join(os.tmpdir(), 'claude-ctxwatch-' + sid + '.json');
  let st = {}; try { st = JSON.parse(fs.readFileSync(sp, 'utf8')); } catch (e) {}
  const cold = (nowMs - t.ts) / 60000 > TTL_MIN[t.tier];
  let line = '';
  if (t.ctx < WARN_AT) st.level = 0;
  if (!cold && t.ctx >= WARN_AT && !(st.level && t.ctx < st.level + WARN_STEP)) {
    line = `This conversation is about ${k(t.ctx)} tokens and the cache is warm. Update wiki/where-we-left-off.md now, then tell the owner in one line that you did.`;
    st.level = t.ctx;
  }
  try { fs.writeFileSync(sp, JSON.stringify(st)); } catch (e) {}
  return line;
}

try {
  const input = JSON.parse(fs.readFileSync(0, 'utf8'));
  const line = note(input, Date.now());
  if (line) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: line } }));
} catch (e) {}
process.exit(0);
