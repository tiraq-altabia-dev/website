/**
 * External service adapters. All optional via environment; each has a safe fallback.
 *  STORAGE (images): IMAGEKIT_PRIVATE_KEY + IMAGEKIT_URL_ENDPOINT -> served by ImageKit CDN
 *                    B2_KEY_ID + B2_APP_KEY + B2_BUCKET + B2_ENDPOINT -> original copy archived in Backblaze B2
 *                    (if ImageKit is missing/fails, B2 is served through /media/<key>; last resort: local uploads/)
 *  BACKUPS: FILEBASE_KEY + FILEBASE_SECRET + FILEBASE_BUCKET (+ FILEBASE_ENDPOINT) -> daily gzip JSON of the database
 *  NOTIFY: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID, RESEND_API_KEY + MAIL_TO, NOTIFY_WEBHOOK_URL; always data/outbox.jsonl
 *  TURNSTILE_SITE_KEY + TURNSTILE_SECRET -> bot protection on contact/review/login
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib');
const s3 = require('./s3');
const ROOT = path.join(__dirname, '..');
const UPLOADS = path.join(ROOT, 'uploads');
const OUTBOX = path.join(ROOT, 'data', 'outbox.jsonl');
const env = k => process.env[k] || '';
const has = (...ks) => ks.every(k => env(k));
let b2c = null, fbc = null;
const b2 = () => (b2c = b2c || s3.client(env('B2_ENDPOINT'), env('B2_KEY_ID'), env('B2_APP_KEY')));
const fb = () => (fbc = fbc || s3.client(env('FILEBASE_ENDPOINT') || 'https://s3.filebase.io', env('FILEBASE_KEY'), env('FILEBASE_SECRET')));
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };

async function saveImage(buf, ext) {
  const name = Date.now() + '-' + crypto.randomBytes(4).toString('hex') + '.' + ext;
  let archived = false, mediaKey = null;
  if (has('B2_KEY_ID', 'B2_APP_KEY', 'B2_BUCKET', 'B2_ENDPOINT')) {
    try { await s3.put(b2(), env('B2_BUCKET'), 'images/' + name, buf, TYPES[ext]); archived = true; mediaKey = 'images/' + name; }
    catch (e) { console.error('[b2] upload failed:', e.message); }
  }
  if (has('IMAGEKIT_PRIVATE_KEY', 'IMAGEKIT_URL_ENDPOINT')) {
    try {
      const fd = new FormData();
      fd.append('file', buf.toString('base64')); fd.append('fileName', name); fd.append('folder', '/tiryaq'); fd.append('useUniqueFileName', 'false');
      const r = await fetch('https://upload.imagekit.io/api/v1/files/upload', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(env('IMAGEKIT_PRIVATE_KEY') + ':').toString('base64') }, body: fd, signal: AbortSignal.timeout(25000) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.url) return { url: j.url, provider: 'imagekit', archivedInB2: archived };
      console.error('[imagekit] upload failed:', r.status);
    } catch (e) { console.error('[imagekit] error:', e.message); }
  }
  if (archived) return { url: '/media/' + name, provider: 'b2', archivedInB2: true };
  fs.mkdirSync(UPLOADS, { recursive: true });
  fs.writeFileSync(path.join(UPLOADS, name), buf);
  return { url: '/uploads/' + name, provider: 'local', archivedInB2: false };
}
async function streamB2(name) { const r = await s3.get(b2(), env('B2_BUCKET'), 'images/' + name); return r; }

async function notify(event, text, data) {
  try { fs.appendFileSync(OUTBOX, JSON.stringify({ at: new Date().toISOString(), event, text, data: data || {} }) + '\n'); } catch {}
  const jobs = [];
  if (has('TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID')) jobs.push(fetch('https://api.telegram.org/bot' + env('TELEGRAM_BOT_TOKEN') + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: env('TELEGRAM_CHAT_ID'), text: '🔔 ' + text }), signal: AbortSignal.timeout(8000) }).then(chk('telegram')));
  if (has('RESEND_API_KEY', 'MAIL_TO')) jobs.push(fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + env('RESEND_API_KEY'), 'Content-Type': 'application/json' }, body: JSON.stringify({ from: env('MAIL_FROM') || 'Tiryaq Al-Tabia <onboarding@resend.dev>', to: [env('MAIL_TO')], subject: 'ترياق الطبيعة: ' + event, text }), signal: AbortSignal.timeout(10000) }).then(chk('resend')));
  if (has('NOTIFY_WEBHOOK_URL')) jobs.push(fetch(env('NOTIFY_WEBHOOK_URL'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event, text, data }), signal: AbortSignal.timeout(8000) }).then(chk('webhook')));
  const rs = await Promise.allSettled(jobs);
  rs.forEach((r, i) => { if (r.status === 'rejected') console.error('[notify] failed:', r.reason && r.reason.message); else if (r.value && r.value.ok === false) console.error('[notify] http', r.value.status, 'channel', i); });
}
const chk = n => r => { if (!r.ok) throw new Error(n + ' http ' + r.status); return r; };

async function notifyPrivate(subject, text) {
  const jobs = [];
  if (has('TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID')) jobs.push(fetch('https://api.telegram.org/bot' + env('TELEGRAM_BOT_TOKEN') + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: env('TELEGRAM_CHAT_ID'), text: '🔐 ' + text, disable_web_page_preview: true }), signal: AbortSignal.timeout(8000) }).then(chk('telegram')));
  if (has('RESEND_API_KEY', 'MAIL_TO')) jobs.push(fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + env('RESEND_API_KEY'), 'Content-Type': 'application/json' }, body: JSON.stringify({ from: env('MAIL_FROM') || 'Tiryaq Al-Tabia <onboarding@resend.dev>', to: [env('MAIL_TO')], subject: 'ترياق الطبيعة: ' + subject, text }), signal: AbortSignal.timeout(10000) }).then(chk('resend')));
  const rs = await Promise.allSettled(jobs);
  let ok = 0; rs.forEach((r, i) => { if (r.status === 'rejected') console.error('[notifyPrivate] failed:', r.reason && r.reason.message); else if (r.value && r.value.ok === false) console.error('[notifyPrivate] http', r.value.status, 'channel', i); else ok++; });
  return ok;
}

async function backup(db) {
  if (!has('FILEBASE_KEY', 'FILEBASE_SECRET', 'FILEBASE_BUCKET')) return { ok: false, reason: 'not_configured' };
  const { sessions, resets, ...rest } = db;
  const body = zlib.gzipSync(JSON.stringify({ at: new Date().toISOString(), data: rest }));
  const key = 'backups/db-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json.gz';
  await s3.put(fb(), env('FILEBASE_BUCKET'), key, body, 'application/gzip');
  return { ok: true, key, bytes: body.length };
}
async function verifyTurnstile(token, ip) {
  if (!has('TURNSTILE_SECRET')) return true;
  if (!token) return false;
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ secret: env('TURNSTILE_SECRET'), response: String(token).slice(0, 2100), remoteip: ip || '' }), signal: AbortSignal.timeout(8000) });
    const j = await r.json(); return !!j.success;
  } catch (e) { console.error('[turnstile] verify error:', e.message); return false; }
}
function publicConfig() { return { turnstileSiteKey: env('TURNSTILE_SITE_KEY') || '' }; }
function status() {
  return { imagekit: has('IMAGEKIT_PRIVATE_KEY', 'IMAGEKIT_URL_ENDPOINT'), b2: has('B2_KEY_ID', 'B2_APP_KEY', 'B2_BUCKET', 'B2_ENDPOINT'), filebaseBackup: has('FILEBASE_KEY', 'FILEBASE_SECRET', 'FILEBASE_BUCKET'),
    telegram: has('TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID'), email: has('RESEND_API_KEY', 'MAIL_TO'), turnstile: has('TURNSTILE_SECRET', 'TURNSTILE_SITE_KEY'), sentry: !!env('SENTRY_DSN') };
}
module.exports = { saveImage, streamB2, notify, notifyPrivate, backup, verifyTurnstile, publicConfig, status };
