/**
 * Tiryaq Al-Tabia — server (Node.js). Run: node server.js  (PORT env optional, default 8080)
 * Data: Neon Postgres when DATABASE_URL is set (jsonb per collection), otherwise data/db.json for local dev.
 * Optional services are configured by environment variables: see .env.example and lib/adapters.js.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
require('./lib/env');
const monitor = require('./lib/monitor'); monitor.init();
const adapters = require('./lib/adapters');
const store = require('./lib/store');
const seo = require('./lib/seo');

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const UPLOADS = path.join(ROOT, 'uploads');
const SEED_FILE = path.join(ROOT, 'data', 'seed.json');
const PORT = process.env.PORT || 8080;
const IS_PROD = process.env.NODE_ENV === 'production';
const SESSION_MS = 1000 * 60 * 60 * 12;
const ROLES = ['admin', 'content', 'cases', 'products'];

/* ---------- passwords ---------- */
function hashPw(pw, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(String(pw), salt, 64).toString('hex');
}
function checkPw(pw, stored) {
  const [salt, h] = String(stored).split(':');
  if (!salt || !h) return false;
  const calc = crypto.scryptSync(String(pw), salt, 64).toString('hex');
  return h.length === calc.length && crypto.timingSafeEqual(Buffer.from(h), Buffer.from(calc));
}
const DUMMY_HASH = hashPw('dummy-password-for-timing');
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');

/* ---------- database (in memory, persisted through lib/store) ---------- */
let db = null;
const COLLS = ['messages', 'reviews', 'caseMedia', 'caseVideos', 'products', 'articles', 'faqs', 'experience', 'audit'];
function normalize() {
  COLLS.forEach(k => { if (!Array.isArray(db[k])) db[k] = []; });
  if (!db.sessions || typeof db.sessions !== 'object') db.sessions = {};
  if (!db.meta) db.meta = {};
  if (!db.settings) db.settings = {};
  // sessions used to be keyed by the raw token: drop them (users just log in again)
  Object.keys(db.sessions).forEach(k => { if (k.length !== 64 || !db.sessions[k].h) delete db.sessions[k]; });
  db.staff.forEach(u => { try { if (u.mustChangePassword === undefined && checkPw('admin12345', u.passwordHash)) u.mustChangePassword = true; } catch {} });
}
async function bootDB() {
  const mode = await store.init();
  let loaded = await store.load();
  if (!loaded) {
    const seed = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'));
    // one-time migration: if an old data/db.json exists and we are moving to Postgres, import it
    const old = path.join(ROOT, 'data', 'db.json');
    if (mode === 'postgres' && fs.existsSync(old)) { loaded = JSON.parse(fs.readFileSync(old, 'utf8')); console.log('[db] migrated data/db.json into Postgres'); }
    else {
      const initial = process.env.ADMIN_INITIAL_PASSWORD || (IS_PROD ? crypto.randomBytes(18).toString('base64url') : 'admin12345');
      if (IS_PROD && !process.env.ADMIN_INITIAL_PASSWORD) console.warn('[db] ADMIN_INITIAL_PASSWORD not set: a random admin password was generated and is unknown. Set the env var and reset (or use the Staff tab).');
      seed.staff = [{ id: 1, username: 'admin', name: 'Admin', role: 'admin', passwordHash: hashPw(initial), active: true, mustChangePassword: true }];
      seed.audit = [{ id: 1, at: new Date().toISOString(), actor: 'system', action: 'seed', entity: 'catalog', detail: 'Initial catalog seeded' }];
      seed.sessions = {}; loaded = seed;
    }
  }
  db = loaded; normalize(); await store.save(db);
  console.log('[db] mode:', store.mode());
}
function saveDB() { return store.save(db); }
function nextId(coll) { return (db[coll].reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1; }
function audit(actor, action, entity, detail) {
  db.audit.unshift({ id: nextId('audit'), at: new Date().toISOString(), actor, action, entity, detail: detail || '' });
  db.audit = db.audit.slice(0, 500);
}
function slugify(s) { return String(s || '').toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '') || ('item-' + Date.now()); }

/* ---------- http helpers ---------- */
const SITE_URL = (process.env.SITE_URL || '').replace(/\/+$/, '');
/* The dashboard lives at a secret path (ADMIN_PATH). It is never linked, never in the sitemap or robots.txt. */
const ADMIN_PATH = (() => { let a = String(process.env.ADMIN_PATH || '').trim(); if (!a) return IS_PROD ? '' : '/admin'; a = '/' + a.replace(/^\/+|\/+$/g, ''); return /^\/[A-Za-z0-9_-]{12,80}$/.test(a) || !IS_PROD ? a : ''; })();
if (IS_PROD && !ADMIN_PATH) console.warn('[admin] ADMIN_PATH not set (or too short): the dashboard page is disabled');
function baseUrl(req) { return SITE_URL || ((req.headers['x-forwarded-proto'] || 'http').split(',')[0] + '://' + req.headers.host); }
function ipOf(req) {
  if (process.env.TRUST_PROXY === '1') {
    const cf = req.headers['cf-connecting-ip']; if (cf) return String(cf).trim();
    const x = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(); if (x) return x;
  }
  return req.socket.remoteAddress || 'x';
}
const CSP = "default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://ik.imagekit.io; font-src 'self'; connect-src 'self'; frame-src https://challenges.cloudflare.com https://www.youtube-nocookie.com https://www.youtube.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests";
const SEC = { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()', 'Cross-Origin-Opener-Policy': 'same-origin-allow-popups', 'Content-Security-Policy': CSP, 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' };
function send(res, code, body, type, extra) {
  const data = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEC, ...(extra || {}) });
  res.end(data);
}
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > (limit || 6 * 1024 * 1024)) { reject(new Error('too_large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch { resolve({}); } });
    req.on('error', reject);
  });
}
function tokenOf(req) { return (req.headers.authorization || '').replace(/^Bearer /, ''); }
function auth(req) {
  const t = tokenOf(req); if (!t) return null;
  const k = sha(t), s = db.sessions[k]; if (!s) return null;
  if (Date.now() - s.at > SESSION_MS) { delete db.sessions[k]; saveDB(); return null; }
  return db.staff.find(u => u.id === s.userId && u.active) || null;
}
const ROLE_CAN = { admin: ['*'], content: ['articles', 'faqs', 'experience', 'reviews'], cases: ['cases', 'categories', 'case_media', 'case_videos'], products: ['products', 'articles'] };
function can(user, area) { if (!user) return false; const p = ROLE_CAN[user.role] || []; return p.includes('*') || p.includes(area); }

/* ---------- rate limiting ---------- */
const buckets = new Map();
function hit(key, windowMs, max) {
  const now = Date.now(); const arr = (buckets.get(key) || []).filter(t => now - t < windowMs); arr.push(now); buckets.set(key, arr);
  if (buckets.size > 20000) { for (const [k, v] of buckets) if (!v.length || now - v[v.length - 1] > 3600000) buckets.delete(k); }
  return arr.length > max;
}
const peek = (key, windowMs, max) => ((buckets.get(key) || []).filter(t => Date.now() - t < windowMs).length >= max);
const clearKey = key => buckets.delete(key);

function publicData() {
  const pub = r => r.published !== false;
  const rs = (db.reviews || []).filter(pub);
  const { whatsapp, phone, email, facebook, instagram, telegram, youtube, aboutAr, aboutEn, privacyAr, privacyEn, termsAr, termsEn } = db.settings;
  return {
    settings: { whatsapp, phone, email, facebook, instagram, telegram, youtube, aboutAr, aboutEn, privacyAr, privacyEn, termsAr, termsEn },
    categories: db.categories.slice().sort((a, b) => a.sortOrder - b.sortOrder),
    cases: db.cases.filter(pub), media: db.caseMedia.filter(m => m.consentConfirmed), videos: db.caseVideos,
    products: db.products.filter(pub), articles: db.articles.filter(pub),
    faqs: db.faqs.filter(pub).sort((a, b) => a.sortOrder - b.sortOrder).map(f => f.id === 2 ? { ...f, answerAr: 'يستقبل النشاط الاستفسارات حول الحالات المدرجة في مكتبة الحالات، ويقدم منتجات طبيعية مع معلومات واضحة عن طريقة استخدامها واحتياطاتها.', answerEn: 'The practice receives inquiries about the cases listed in the case library and offers natural products with clear usage and precaution information.' } : f.id === 10 ? { ...f, answerAr: 'تختلف احتياطات المنتجات بحسب العمر والحالة الصحية والأدوية المستخدمة. راجع الاحتياطات والتحذيرات في صفحة المنتج قبل الاستخدام، ويمكنك التواصل معنا للاستفسار عن تفاصيله.', answerEn: 'Product precautions vary by age, health condition, and medications in use. Review the precautions and warnings on the product page before use, and contact us with any questions about its details.' } : f), experience: db.experience.slice().sort((a, b) => a.sortOrder - b.sortOrder),
    reviews: rs.map(r => ({ id: r.id, name: r.name, rating: r.rating, text: r.text, createdAt: r.createdAt, relatedType: r.relatedType, relatedSlug: r.relatedSlug })),
    rating: rs.length ? { avg: Math.round(rs.reduce((s, r) => s + (Number(r.rating) || 0), 0) / rs.length * 10) / 10, count: rs.length } : { avg: 0, count: 0 },
    config: adapters.publicConfig()
  };
}

/* ---------- validation ---------- */
const SETTINGS_KEYS = ['whatsapp', 'phone', 'email', 'facebook', 'instagram', 'telegram', 'youtube', 'aboutAr', 'aboutEn', 'privacyAr', 'privacyEn', 'termsAr', 'termsEn'];
const PROTECTED = ['passwordHash', 'mustChangePassword', 'id'];
function sniffImage(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF) return 'jpg';
  if (buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]))) return 'png';
  if (buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP') return 'webp';
  if (buf.slice(0, 3).toString() === 'GIF') return 'gif';
  return null;
}
function strongPw(np) { return np.length >= 10 && /[A-Za-z\u0600-\u06FF]/.test(np) && /\d/.test(np) && np !== 'admin12345'; }

/* ---------- static files ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg', '.xml', '.txt', '.ttf', '.webmanifest']);
const zcache = new Map();
function assetVersion(f) { try { return crypto.createHash('md5').update(fs.readFileSync(path.join(PUBLIC, f))).digest('hex').slice(0, 8); } catch { return '1'; } }
let VER = {}; function loadVersions() { VER = { css: assetVersion('styles.css'), js: assetVersion('app.js') }; }
let TEMPLATE = ''; function loadTemplate() { TEMPLATE = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8').replace(/styles\.css\?v=\w+/, 'styles.css?v=' + VER.css).replace(/app\.js\?v=\w+/, 'app.js?v=' + VER.js); }
function sendBuffer(req, res, code, buf, type, ext, headers) {
  const ae = String(req.headers['accept-encoding'] || '');
  let enc = null, out = buf;
  if (COMPRESSIBLE.has(ext) && buf.length > 600) {
    const key = type + buf.length + crypto.createHash('md5').update(buf).digest('hex');
    let z = zcache.get(key);
    if (!z) { z = { br: zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } }), gz: zlib.gzipSync(buf, { level: 9 }) }; if (zcache.size > 300) zcache.clear(); zcache.set(key, z); }
    if (/\bbr\b/.test(ae)) { enc = 'br'; out = z.br; } else if (/\bgzip\b/.test(ae)) { enc = 'gzip'; out = z.gz; }
  }
  res.writeHead(code, { 'Content-Type': type, 'Content-Length': out.length, Vary: 'Accept-Encoding', ...(enc ? { 'Content-Encoding': enc } : {}), ...SEC, ...headers });
  res.end(out);
}
function serveAdminShell(req, res) {
  const head = '<title>Dashboard</title><meta name="robots" content="noindex,nofollow,noarchive"><meta name="x-ap" content="' + ADMIN_PATH + '">';
  let html = TEMPLATE.replace('<!--SEO_HEAD-->', head).replace('<!--SEO_BODY-->', '');
  sendBuffer(req, res, 200, Buffer.from(html), 'text/html; charset=utf-8', '.html', { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow, noarchive' });
}
function servePage(req, res, url) {
  const route = seo.resolve(db, url.pathname);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'ar';
  const r = seo.build(db, route, { base: baseUrl(req), lang, path: url.pathname });
  let html = TEMPLATE.replace('<!--SEO_HEAD-->', r.head).replace('<!--SEO_BODY-->', r.body)
    .replace('<html lang="ar" dir="rtl">', '<html lang="' + lang + '" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">');
  sendBuffer(req, res, r.status, Buffer.from(html), 'text/html; charset=utf-8', '.html', { 'Cache-Control': 'no-cache' });
}

/* ---------- server ---------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  const isAdminPage = !!ADMIN_PATH && (p === ADMIN_PATH || p === ADMIN_PATH + '/');
  const ip = ipOf(req);
  try {
    if (p === '/health' || p === '/healthz') {
      if (req.method === 'HEAD') { res.writeHead(200, { 'Cache-Control': 'no-store' }); return res.end(); }
      const d = await store.ping(); return send(res, d.ok ? 200 : 503, { ok: d.ok, db: d.mode, uptime: Math.round(process.uptime()) });
    }
    if (isAdminPage && (req.method === 'GET' || req.method === 'HEAD')) return serveAdminShell(req, res);
    if (p.startsWith('/api/') && hit('api:' + ip, 60000, 240)) return send(res, 429, { error: 'rate_limited' });

    // ---------- API ----------
    if (p === '/api/public' && req.method === 'GET') return send(res, 200, publicData(), null, { 'Cache-Control': 'public, max-age=30' });

    if (p === '/api/reviews' && req.method === 'POST') {
      if (hit('rev:' + ip, 3600000, 5)) return send(res, 429, { error: 'too_many_reviews' });
      const b = await readBody(req, 20000);
      if (!(await adapters.verifyTurnstile(b.cf, ip))) return send(res, 400, { error: 'captcha_failed' });
      const name = String(b.name || '').trim().slice(0, 80), text = String(b.text || '').trim().slice(0, 1000);
      const rating = Math.max(1, Math.min(5, Math.round(Number(b.rating) || 0)));
      if (!name || !text || !rating) return send(res, 400, { error: 'name_text_rating_required' });
      const review = { id: nextId('reviews'), name, rating, text, relatedType: ['case', 'product', 'general'].includes(b.relatedType) ? b.relatedType : 'general', relatedSlug: String(b.relatedSlug || '').slice(0, 120), published: false, createdAt: new Date().toISOString() };
      db.reviews.push(review); audit('visitor', 'submit', 'reviews', '#' + review.id + ' (pending)'); saveDB();
      adapters.notify('review', 'تقييم جديد بانتظار الموافقة: ' + name + ' (' + rating + '/5)', { id: review.id });
      return send(res, 200, { ok: true, pending: true });
    }
    if (p === '/api/contact' && req.method === 'POST') {
      if (hit('con:' + ip, 3600000, 8)) return send(res, 429, { error: 'too_many_requests' });
      const b = await readBody(req, 20000);
      if (!(await adapters.verifyTurnstile(b.cf, ip))) return send(res, 400, { error: 'captcha_failed' });
      const m = { id: nextId('messages'), name: String(b.name || '').trim().slice(0, 80), phone: String(b.phone || '').trim().slice(0, 40), text: String(b.text || '').trim().slice(0, 2000), createdAt: new Date().toISOString(), handled: false };
      if (!m.name || !m.phone || !m.text) return send(res, 400, { error: 'name_phone_text_required' });
      db.messages.push(m); saveDB();
      adapters.notify('رسالة جديدة', 'رسالة جديدة من الموقع\nالاسم: ' + m.name + '\nالهاتف: ' + m.phone + '\n' + m.text.slice(0, 500), { id: m.id });
      return send(res, 200, { ok: true });
    }
    if (p === '/api/login' && req.method === 'POST') {
      const b = await readBody(req, 10000);
      const uname = String(b.username || '').slice(0, 60);
      const key = 'login:' + ip + ':' + uname.toLowerCase();
      if (peek(key, 15 * 60000, 8) || hit('loginip:' + ip, 60000, 30)) return send(res, 429, { error: 'too_many_attempts' });
      if (!(await adapters.verifyTurnstile(b.cf, ip))) return send(res, 400, { error: 'captcha_failed' });
      const u = db.staff.find(x => x.username === uname && x.active);
      const ok = checkPw(String(b.password || '').slice(0, 200), u ? u.passwordHash : DUMMY_HASH) && !!u;
      if (!ok) { hit(key, 15 * 60000, 8); return send(res, 401, { error: 'invalid_credentials' }); }
      clearKey(key);
      const token = crypto.randomBytes(32).toString('hex');
      const now = Date.now(); Object.keys(db.sessions).forEach(k => { if (now - db.sessions[k].at > SESSION_MS) delete db.sessions[k]; });
      db.sessions[sha(token)] = { userId: u.id, at: now, h: 1 }; saveDB();
      return send(res, 200, { token, mustChangePassword: !!u.mustChangePassword, user: { id: u.id, username: u.username, name: u.name, role: u.role } });
    }
    if (p === '/api/logout' && req.method === 'POST') { delete db.sessions[sha(tokenOf(req))]; saveDB(); return send(res, 200, { ok: true }); }
    if (p === '/api/admin' && req.method === 'GET') {
      const u = auth(req); if (!u) return send(res, 401, { error: 'unauthorized' });
      const AREA = { categories: 'categories', cases: 'cases', caseMedia: 'case_media', caseVideos: 'case_videos', products: 'products', articles: 'articles', faqs: 'faqs', experience: 'experience', reviews: 'reviews', messages: 'reviews' };
      const out = { user: { id: u.id, username: u.username, name: u.name, role: u.role }, mustChangePassword: !!u.mustChangePassword, categories: db.categories };
      Object.keys(AREA).forEach(k => { out[k] = can(u, AREA[k]) ? db[k] : []; });
      out.settings = u.role === 'admin' ? db.settings : { whatsapp: db.settings.whatsapp };
      if (u.role === 'admin') { out.staff = db.staff.map(s => ({ id: s.id, username: s.username, name: s.name, role: s.role, active: s.active })); out.audit = db.audit; out.integrations = { ...adapters.status(), db: store.mode(), lastBackup: db.meta.lastBackup || null }; }
      else { out.staff = []; out.audit = []; }
      return send(res, 200, out);
    }
    if (p === '/api/forgot' && req.method === 'POST') {
      const b = await readBody(req, 5000);
      const uname = String(b.username || '').slice(0, 60);
      if (hit('forgot:' + ip, 3600000, 5) || hit('forgotu:' + uname.toLowerCase(), 3600000, 3)) return send(res, 429, { error: 'too_many_attempts' });
      if (!(await adapters.verifyTurnstile(b.cf, ip))) return send(res, 400, { error: 'captcha_failed' });
      const u = db.staff.find(x => x.username === uname && x.active && x.role === 'admin');
      if (u && SITE_URL && ADMIN_PATH) {
        const tok = crypto.randomBytes(32).toString('hex');
        const now = Date.now(); db.resets = db.resets || {};
        Object.keys(db.resets).forEach(k => { if (now - db.resets[k].at > 30 * 60000 || db.resets[k].userId === u.id) delete db.resets[k]; });
        db.resets[sha(tok)] = { userId: u.id, at: now }; saveDB();
        audit(u.username, 'forgot_password_requested', 'staff', '#' + u.id); saveDB();
        adapters.notifyPrivate('إعادة تعيين كلمة المرور', 'طلب إعادة تعيين كلمة مرور لوحة التحكم.\nالرابط صالح 30 دقيقة ويعمل مرة واحدة. إن لم تطلبه فتجاهله:\n' + SITE_URL + ADMIN_PATH + '#reset=' + tok);
      }
      return send(res, 200, { ok: true });   // same answer whether or not the account exists
    }
    if (p === '/api/reset' && req.method === 'POST') {
      const b = await readBody(req, 5000);
      if (hit('reset:' + ip, 600000, 10)) return send(res, 429, { error: 'too_many_attempts' });
      const np = String(b.password || '');
      const r = String(b.token || '').length === 64 ? (db.resets || {})[sha(String(b.token))] : null;
      if (!r || Date.now() - r.at > 30 * 60000) return send(res, 400, { error: 'invalid_or_expired_link' });
      if (!strongPw(np)) return send(res, 400, { error: 'weak_password_min10_letters_and_digits' });
      const u = db.staff.find(x => x.id === r.userId && x.active);
      if (!u) return send(res, 400, { error: 'invalid_or_expired_link' });
      u.passwordHash = hashPw(np); u.mustChangePassword = false;
      delete db.resets[sha(String(b.token))];
      Object.keys(db.sessions).forEach(k => { if (db.sessions[k].userId === u.id) delete db.sessions[k]; });
      audit(u.username, 'reset_password', 'staff', '#' + u.id); saveDB();
      adapters.notifyPrivate('تم تغيير كلمة المرور', 'تم تغيير كلمة مرور لوحة التحكم عبر رابط الاستعادة. إن لم تكن أنت فاتصل بالمطور فورًا.');
      return send(res, 200, { ok: true });
    }
    if (p === '/api/change-password' && req.method === 'POST') {
      const u = auth(req); if (!u) return send(res, 401, { error: 'unauthorized' });
      if (hit('pw:' + u.id, 600000, 10)) return send(res, 429, { error: 'too_many_attempts' });
      const b = await readBody(req, 5000);
      if (!checkPw(b.current || '', u.passwordHash)) return send(res, 400, { error: 'wrong_current_password' });
      const np = String(b.next || '');
      if (!strongPw(np)) return send(res, 400, { error: 'weak_password_min10_letters_and_digits' });
      u.passwordHash = hashPw(np); u.mustChangePassword = false;
      const keep = sha(tokenOf(req)); Object.keys(db.sessions).forEach(k => { if (db.sessions[k].userId === u.id && k !== keep) delete db.sessions[k]; });
      audit(u.username, 'change_password', 'staff', '#' + u.id); saveDB(); return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/backup' && req.method === 'POST') {
      const u = auth(req); if (!u || u.role !== 'admin' || u.mustChangePassword) return send(res, 403, { error: 'forbidden' });
      try { const r = await adapters.backup(db); if (r.ok) { db.meta.lastBackup = new Date().toISOString(); saveDB(); } return send(res, r.ok ? 200 : 400, r); }
      catch (e) { monitor.capture(e); return send(res, 502, { ok: false, error: 'backup_failed' }); }
    }
    if (p === '/api/upload' && req.method === 'POST') {
      const u = auth(req); if (!u) return send(res, 401, { error: 'unauthorized' });
      if (u.mustChangePassword) return send(res, 403, { error: 'password_change_required' });
      if (!can(u, 'case_media') && !can(u, 'products') && !can(u, 'articles') && !can(u, 'experience')) return send(res, 403, { error: 'forbidden' });
      if (hit('up:' + u.id, 60000, 30)) return send(res, 429, { error: 'rate_limited' });
      const b = await readBody(req);
      const m = /^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(b.dataUrl || '');
      if (!m) return send(res, 400, { error: 'invalid_image' });
      const buf = Buffer.from(m[2], 'base64');
      if (buf.length > 4 * 1024 * 1024) return send(res, 400, { error: 'image_too_large' });
      const ext = sniffImage(buf); if (!ext) return send(res, 400, { error: 'invalid_image' });
      const saved = await adapters.saveImage(buf, ext);
      audit(u.username, 'upload', 'image', saved.provider); saveDB();
      return send(res, 200, { url: saved.url, provider: saved.provider });
    }
    if (p.startsWith('/media/') && req.method === 'GET') {
      const name = p.slice(7);
      if (!/^[\w.-]{8,80}\.(jpg|png|webp|gif)$/.test(name)) return send(res, 404, { error: 'not_found' });
      try {
        const r = await adapters.streamB2(name); const ext = path.extname(name);
        res.writeHead(200, { 'Content-Type': MIME[ext], 'Cache-Control': 'public, max-age=31536000, immutable', ...SEC }); return r.Body.pipe(res);
      } catch { return send(res, 404, { error: 'not_found' }); }
    }

    const crud = /^\/api\/crud\/([a-zA-Z_]+)(?:\/(\d+))?$/.exec(p);
    if (crud) {
      const u = auth(req); if (!u) return send(res, 401, { error: 'unauthorized' });
      if (u.mustChangePassword) return send(res, 403, { error: 'password_change_required' });
      const coll = crud[1], id = crud[2] ? Number(crud[2]) : null;
      const areaMap = { categories: 'categories', cases: 'cases', caseMedia: 'case_media', caseVideos: 'case_videos', products: 'products', articles: 'articles', faqs: 'faqs', experience: 'experience', reviews: 'reviews', messages: 'reviews', staff: 'staff', settings: 'settings' };
      if (!(coll in areaMap) || !db[coll]) return send(res, 404, { error: 'unknown_collection' });
      if ((coll === 'staff' || coll === 'settings') && u.role !== 'admin') return send(res, 403, { error: 'forbidden' });
      if (coll !== 'settings' && !can(u, areaMap[coll])) return send(res, 403, { error: 'forbidden' });

      if (req.method === 'POST' && coll === 'settings') {
        const b = await readBody(req, 100000); const clean = {};
        SETTINGS_KEYS.forEach(k => { if (typeof b[k] === 'string') clean[k] = b[k].slice(0, 20000); });
        db.settings = { ...db.settings, ...clean }; audit(u.username, 'update', 'settings', ''); saveDB(); return send(res, 200, { ok: true });
      }
      if (req.method === 'POST') {
        const b = await readBody(req, 200000);
        PROTECTED.forEach(k => { delete b[k]; });
        if (coll === 'caseMedia' && !id && typeof b.sensitive !== 'boolean') return send(res, 400, { error: 'sensitive_required' });
        if (coll === 'staff') {
          if (b.role !== undefined && !ROLES.includes(b.role)) return send(res, 400, { error: 'invalid_role' });
          if (b.username !== undefined) { b.username = String(b.username).trim().slice(0, 40); if (!/^[A-Za-z0-9_.-]{3,40}$/.test(b.username)) return send(res, 400, { error: 'invalid_username' }); if (db.staff.some(s => s.username === b.username && s.id !== id)) return send(res, 400, { error: 'username_taken' }); }
          if (b.password) { if (!strongPw(String(b.password))) return send(res, 400, { error: 'weak_password_min10_letters_and_digits' }); b.passwordHash = hashPw(b.password); b.mustChangePassword = true; }
          delete b.password;
          if (!id && (!b.username || !b.passwordHash)) return send(res, 400, { error: 'username_and_password_required' });
          const admins = db.staff.filter(s => s.role === 'admin' && s.active && s.id !== id);
          if (id && (b.role && b.role !== 'admin' || b.active === false) && !admins.length && db.staff.find(s => s.id === id && s.role === 'admin')) return send(res, 400, { error: 'cannot_remove_last_admin' });
        }
        if (id) {
          const i = db[coll].findIndex(r => r.id === id); if (i < 0) return send(res, 404, { error: 'not_found' });
          db[coll][i] = { ...db[coll][i], ...b, id }; audit(u.username, 'update', coll, '#' + id);
          if (coll === 'staff' && (b.passwordHash || b.active === false)) Object.keys(db.sessions).forEach(k => { if (db.sessions[k].userId === id) delete db.sessions[k]; });
        } else {
          b.id = nextId(coll);
          if (!b.slug && (b.titleEn || b.nameEn)) b.slug = slugify(b.titleEn || b.nameEn);
          if (['cases', 'products', 'articles'].includes(coll) && b.slug && db[coll].some(r => r.slug === b.slug)) b.slug += '-' + b.id;
          if (b.createdAt === undefined && ['cases', 'articles', 'products'].includes(coll)) b.createdAt = new Date().toISOString();
          db[coll].push(b); audit(u.username, 'create', coll, '#' + b.id);
        }
        saveDB(); return send(res, 200, { ok: true, id: id || b.id });
      }
      if (req.method === 'DELETE' && id) {
        if (coll === 'staff') { if (id === u.id) return send(res, 400, { error: 'cannot_delete_self' }); Object.keys(db.sessions).forEach(k => { if (db.sessions[k].userId === id) delete db.sessions[k]; }); }
        db[coll] = db[coll].filter(r => r.id !== id);
        if (coll === 'cases') { db.caseMedia = db.caseMedia.filter(m => m.caseId !== id); db.caseVideos = db.caseVideos.filter(v => v.caseId !== id); }
        audit(u.username, 'delete', coll, '#' + id); saveDB(); return send(res, 200, { ok: true });
      }
      return send(res, 405, { error: 'method_not_allowed' });
    }
    if (p.startsWith('/api/')) return send(res, 404, { error: 'not_found' });

    // ---------- SEO files ----------
    if (p === '/robots.txt') return send(res, 200, 'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ' + baseUrl(req) + '/sitemap.xml\n', 'text/plain; charset=utf-8', { 'Cache-Control': 'public, max-age=3600' });
    if (p === '/sitemap.xml') return send(res, 200, seo.sitemap(db, baseUrl(req)), 'application/xml; charset=utf-8', { 'Cache-Control': 'public, max-age=3600' });

    // ---------- static ----------
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'method_not_allowed' });
    let rel; try { rel = decodeURIComponent(p); } catch { return send(res, 400, 'Bad request', 'text/plain'); }
    if (rel.includes('\0')) return send(res, 400, 'Bad request', 'text/plain');
    const isUpload = rel.startsWith('/uploads/');
    const baseDir = isUpload ? UPLOADS : PUBLIC;
    const file = path.resolve(baseDir, '.' + (isUpload ? rel.slice(8) : rel));
    const ext = path.extname(file).toLowerCase();
    if (ext && (file.startsWith(baseDir + path.sep)) && fs.existsSync(file) && fs.statSync(file).isFile() && !(rel === '/index.html')) {
      const buf = fs.readFileSync(file);
      const long = /\/fonts\/|\.(png|webp|jpg|ico)$/.test(rel) || /[?&]v=/.test(url.search);
      return sendBuffer(req, res, 200, buf, MIME[ext] || 'application/octet-stream', ext, { 'Cache-Control': isUpload ? 'public, max-age=31536000, immutable' : (long ? 'public, max-age=31536000, immutable' : 'public, max-age=3600') });
    }
    if (ext && ext !== '.html') return send(res, 404, 'Not found', 'text/plain');
    // legacy hash URLs are handled client side; everything else is an SPA page rendered with server-side SEO
    return servePage(req, res, url);
  } catch (e) {
    monitor.capture(e); console.error('[server] error:', e && e.message);
    if (!res.headersSent) send(res, 500, { error: 'server_error' });
  }
});

/* ---------- backups: daily to Filebase (when configured) ---------- */
function scheduleBackups() {
  const run = async () => {
    try {
      const last = db.meta.lastBackup ? Date.parse(db.meta.lastBackup) : 0;
      if (Date.now() - last < 20 * 3600 * 1000) return;
      const r = await adapters.backup(db);
      if (r.ok) { db.meta.lastBackup = new Date().toISOString(); saveDB(); console.log('[backup] saved', r.key); }
    } catch (e) { monitor.capture(e); console.error('[backup] failed:', e.message); adapters.notify('backup_failed', 'فشل النسخ الاحتياطي: ' + e.message, {}); }
  };
  setTimeout(run, 60000); setInterval(run, 3 * 3600 * 1000).unref();
}

async function shutdown() { try { await store.flush(); await monitor.flush(); } catch {} process.exit(0); }
process.on('SIGTERM', shutdown); process.on('SIGINT', shutdown);
process.on('unhandledRejection', e => { monitor.capture(e); console.error('[unhandledRejection]', e && e.message); });
process.on('uncaughtException', e => { monitor.capture(e); console.error('[uncaughtException]', e && e.message); });

if (require.main === module) {
  bootDB().then(() => { loadVersions(); loadTemplate(); server.listen(PORT, () => { console.log('Tiryaq Al-Tabia running on port ' + PORT); scheduleBackups(); }); })
    .catch(e => { console.error('FATAL boot error:', e.message); monitor.capture(e); process.exit(1); });
}
module.exports = { server, bootDB, loadVersions, loadTemplate };
