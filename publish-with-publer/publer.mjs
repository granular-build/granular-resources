// publer.mjs — general one-click publisher. Publishes/schedules a folder of media to Publer.
//
// Setup once: connect your accounts in Publer + put your API key in the vault.
// Then this publishes ANY media folder + caption to ANY connected network.
//
// Env:
//   PUBLER_API_KEY   (preferred)  — your Publer API key. Falls back to PUBLER_GRANULAR.
//   PUBLER_WORKSPACE_ID (optional) — pin a workspace; otherwise auto-picked.
//
// Usage:
//   node publer.mjs <mediaDir> [--network=instagram] [--account=<name|id>] [--when=now|<ISO8601>]
//
// <mediaDir> holds ordered media (01-*.png, 02-*.jpg, 01-*.mp4, …) + caption.txt
//            (+ optional first-comment.txt for hashtags).

import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://app.publer.com/api/v1';
const KEY = process.env.PUBLER_API_KEY || process.env.PUBLER_GRANULAR;
if (!KEY) { console.error('✗ Set PUBLER_API_KEY (or PUBLER_GRANULAR) in the vault.'); process.exit(1); }

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith('--')) || '.';
const flag = (k, d) => {
  const f = args.find((a) => a.startsWith(`--${k}=`));
  return f ? f.split('=').slice(1).join('=') : d;
};
const network = flag('network', 'instagram');
const accountSel = flag('account', '');
const when = flag('when', 'now');
const dry = args.includes('--dry-run');

const auth = (extra = {}) => ({ Authorization: `Bearer-API ${KEY}`, Accept: 'application/json', ...extra });
const json = (h = {}) => auth({ 'Content-Type': 'application/json', ...h });

async function getWorkspaceId() {
  if (process.env.PUBLER_WORKSPACE_ID) return process.env.PUBLER_WORKSPACE_ID;
  const r = await fetch(`${BASE}/workspaces`, { headers: auth() });
  const ws = await r.json();
  if (!Array.isArray(ws) || ws.length === 0) throw new Error('No Publer workspaces found.');
  return ws[0].id;
}

async function getAccount(wid) {
  const r = await fetch(`${BASE}/accounts`, { headers: auth({ 'Publer-Workspace-Id': wid }) });
  const accts = await r.json();
  let pool = accts.filter((a) => !network || a.provider === network);
  if (accountSel) {
    pool = pool.filter((a) => a.id === accountSel || (a.name || '').toLowerCase() === accountSel.toLowerCase());
  }
  if (pool.length === 0) {
    throw new Error(`No connected ${network} account${accountSel ? ` matching "${accountSel}"` : ''}. ` +
      `Available: ${accts.map((a) => `${a.provider}:${a.name}`).join(', ')}`);
  }
  if (pool.length > 1) {
    throw new Error(`Multiple ${network} accounts — pass --account=<name|id>. ` +
      `Options: ${pool.map((a) => a.name).join(', ')}`);
  }
  return pool[0];
}

const MEDIA_RE = /\.(png|jpe?g|webp|gif|mp4|mov|m4v)$/i;
const isVideo = (f) => /\.(mp4|mov|m4v)$/i.test(f);

async function uploadMedia(wid, file) {
  const fd = new FormData();
  const type = isVideo(file) ? 'video/mp4' : 'image/png';
  fd.append('file', new Blob([fs.readFileSync(file)], { type }), path.basename(file));
  const r = await fetch(`${BASE}/media`, { method: 'POST', headers: auth({ 'Publer-Workspace-Id': wid }), body: fd });
  const j = await r.json();
  if (!j.id) throw new Error(`Upload failed for ${path.basename(file)}: ${JSON.stringify(j)}`);
  return j;
}

async function main() {
  const caption = fs.readFileSync(path.join(dir, 'caption.txt'), 'utf8').trim();
  const fcPath = path.join(dir, 'first-comment.txt');
  const firstComment = fs.existsSync(fcPath) ? fs.readFileSync(fcPath, 'utf8').trim() : '';
  const files = fs.readdirSync(path.join(dir, 'slides')).filter((f) => MEDIA_RE.test(f)).sort()
    .map((f) => path.join(dir, 'slides', f));
  if (files.length === 0) throw new Error(`No media in ${path.join(dir, 'slides')}`);

  const wid = await getWorkspaceId();
  const account = await getAccount(wid);
  console.log(`→ ${account.provider}:${account.name} (workspace ${wid}) · ${files.length} media · ${when === 'now' ? 'publish now' : 'schedule ' + when}`);

  if (dry) {
    console.log('  media:', files.map((f) => path.basename(f)).join(', '));
    console.log('  caption:', caption.length, 'chars · firstComment:', firstComment.length, 'chars · type:', files.some(isVideo) ? 'video' : 'photo');
    console.log('(dry-run — discovery OK, no upload, no post)');
    return;
  }

  const media = [];
  for (const f of files) { const m = await uploadMedia(wid, f); media.push(m); console.log('  uploaded', path.basename(f)); }

  const net = { type: files.some(isVideo) ? 'video' : 'photo', text: caption, media };
  if (firstComment) net.firstComment = firstComment;
  const acct = when === 'now' ? { id: account.id } : { id: account.id, scheduled_at: when };
  const body = { bulk: { state: 'scheduled', posts: [{ networks: { [network]: net }, accounts: [acct] }] } };
  const endpoint = when === 'now' ? '/posts/schedule/publish' : '/posts/schedule';

  const res = await fetch(`${BASE}${endpoint}`, { method: 'POST', headers: json({ 'Publer-Workspace-Id': wid }), body: JSON.stringify(body) });
  const txt = await res.text();
  console.log('CREATE HTTP', res.status, txt.slice(0, 200));
  let jobId; try { jobId = JSON.parse(txt).job_id; } catch {}
  if (!jobId) return;
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const jr = await fetch(`${BASE}/job_status/${jobId}`, { headers: auth({ 'Publer-Workspace-Id': wid }) });
    const s = await jr.json().catch(() => ({}));
    if (s.status === 'complete') { console.log('✓ DONE', s.payload?.[0]?.post?.post_link || `(scheduled ${when})`); return; }
    if (s.status === 'failed') { console.log('✗ FAILED', JSON.stringify(s).slice(0, 400)); return; }
    console.log(`  job[${i}] ${s.status}`);
  }
}

main().catch((e) => { console.error('✗', e.message); process.exit(1); });
