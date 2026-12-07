// Sentry (optional). Without SENTRY_DSN everything is a no-op.
let S = null;
function init() {
  if (!process.env.SENTRY_DSN) return false;
  try { S = require('@sentry/node'); S.init({ dsn: process.env.SENTRY_DSN, environment: process.env.NODE_ENV || 'production', tracesSampleRate: 0, sendDefaultPii: false }); return true; }
  catch (e) { console.error('[sentry] init failed:', e.message); return false; }
}
function capture(e) { try { if (S) S.captureException(e); } catch {} }
async function flush() { try { if (S) await S.flush(2000); } catch {} }
module.exports = { init, capture, flush, enabled: () => !!S };
