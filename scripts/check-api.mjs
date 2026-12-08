// End to end check of accounts and saved progress against a running app and its real database.
//   npm run check:api            (app must be running on APP_URL, default http://localhost:3000)
// It creates throwaway accounts named zz_check_*, and removes exactly those when it finishes.
import './env.mjs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import postgres from 'postgres';

const base = process.env.APP_URL || 'http://localhost:3000';
const run = crypto.randomBytes(3).toString('hex');
const names = [`zz_check_a_${run}`, `zz_check_b_${run}`];
const password = crypto.randomBytes(12).toString('hex');
let passed = 0;
const ok = (label) => { passed++; console.log('ok  ', label); };

function client() {
  let cookie = '';
  return async (path, body, headers = {}) => {
    const res = await fetch(base + path, {
      method: body ? 'POST' : 'GET',
      headers: { ...(body ? { 'Content-Type': 'application/json', Origin: base } : {}), ...(cookie ? { Cookie: cookie } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
    const set = res.headers.getSetCookie().find((c) => c.startsWith('lx_session='));
    if (set) cookie = set.split(';')[0];
    return { status: res.status, data: await res.json().catch(() => ({})), set };
  };
}

const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
try {
  const a = client(), b = client(), stranger = client();

  assert.equal((await stranger('/api/state')).status, 401);
  assert.equal((await stranger('/api/signup', { username: names[0], password }, { Origin: 'https://evil.example' })).status, 403);
  ok('logged out readers get nothing, other origins are blocked');

  const made = await a('/api/signup', { username: names[0].toUpperCase(), password, timezone: 'Asia/Kolkata' });
  assert.equal(made.status, 200);
  assert.match(made.data.recoveryCode, /^\w{4}-\w{4}-\w{4}$/);
  assert.match(made.set, /HttpOnly/i);
  assert.match(made.set, /SameSite=lax/i);
  assert.equal((await b('/api/signup', { username: names[0], password })).status, 409);
  assert.equal((await b('/api/signup', { username: names[1], password })).status, 200);
  ok('sign up, lowercase usernames, unique, httpOnly cookie');

  const now = Date.now();
  const read = { id: crypto.randomUUID(), type: 'read', slug: 'acid-properties', at: now, seconds: 90, wrong: [1], right: [0] };
  const send = { username: names[0], timezone: 'Asia/Kolkata', events: [read] };
  let res = await a('/api/sync', send);
  assert.equal(res.status, 200);
  assert.equal(res.data.reads.length, 1);
  assert.deepEqual(res.data.weak.map((w) => [w.slug, w.q]), [['acid-properties', 1]]);
  res = await a('/api/sync', send);
  assert.equal(res.data.reads.length, 1);
  assert.equal((await a('/api/state')).data.reads.length, 1);
  ok('a read is saved once, even if sent twice, with its weak spot');

  res = await a('/api/sync', { ...send, events: [{ ...read, id: crypto.randomUUID(), seconds: 5 }] });
  assert.equal(res.data.reads.length, 1);
  ok('a read that was too fast is not counted');

  res = await a('/api/sync', { ...send, events: [{ id: crypto.randomUUID(), type: 'revise', slug: 'acid-properties', q: 1, correct: true, at: Date.now() }] });
  assert.equal(res.data.weak.length, 0);
  ok('getting it right in revision clears the weak spot');

  // the same account on a second device
  const laptop = client();
  assert.equal((await laptop('/api/login', { username: names[0], password })).status, 200);
  assert.equal((await laptop('/api/state')).data.reads.length, 1);
  const second = { id: crypto.randomUUID(), type: 'read', slug: 'dns-resolution', at: Date.now(), seconds: 90, wrong: [], right: [0, 1] };
  assert.equal((await laptop('/api/sync', { ...send, events: [second] })).status, 200);
  assert.deepEqual((await a('/api/state')).data.reads.map((r) => r.slug).sort(), ['acid-properties', 'dns-resolution']);
  ok('a second device sees the same progress, and its reads show on the first');

  assert.equal((await b('/api/state')).data.reads.length, 0);
  assert.equal((await b('/api/sync', send)).status, 409);
  ok('one reader cannot see or change another');

  assert.equal((await a('/api/push', { endpoint: 'https://localhost/steal', keys: { p256dh: 'a', auth: 'b' } })).status, 400);
  assert.equal((await a('/api/report', { slug: 'acid-properties', note: 'check run, please ignore' })).status, 200);
  assert.equal((await stranger('/api/cron/notify', {})).status, 401);
  assert.equal((await stranger('/api/cron/notify', {}, { 'x-cron-secret': process.env.CRON_SECRET })).status, 200);
  ok('push address checked, error report saved, cron needs its secret');

  const fresh = crypto.randomBytes(12).toString('hex');
  assert.equal((await a('/api/password', { current: 'wrong-password', next: fresh })).status, 403);
  assert.equal((await a('/api/password', { current: password, next: fresh })).status, 200);
  assert.equal((await stranger('/api/login', { username: names[0], password })).status, 401);
  assert.equal((await stranger('/api/login', { username: names[0], password: fresh })).status, 200);
  ok('password change works and the old one stops working');

  const again = client();
  const recovered = await again('/api/recover', { username: names[0], code: made.data.recoveryCode.toLowerCase(), password });
  assert.equal(recovered.status, 200);
  assert.notEqual(recovered.data.recoveryCode, made.data.recoveryCode);
  assert.equal((await a('/api/state')).status, 401);
  assert.equal((await client()('/api/recover', { username: names[0], code: made.data.recoveryCode, password })).status, 401);
  ok('recovery code works once and signs out other devices');

  assert.equal((await again('/api/logout', {})).status, 200);
  assert.equal((await again('/api/state')).status, 401);
  ok('log out');

  for (let i = 0; i < 5; i++) await stranger('/api/login', { username: names[1], password: 'not-the-password' });
  assert.equal((await stranger('/api/login', { username: names[1], password })).status, 429);
  ok('five wrong passwords lock that username for a while');

  console.log(`${passed} checks passed`);
} catch (error) {
  console.error('FAILED:', error.message);
  process.exitCode = 1;
} finally {
  await sql`delete from error_reports where user_id in (select id from users where username in ${sql(names)})`;
  await sql`delete from login_attempts where username in ${sql(names)}`;
  await sql`delete from users where username in ${sql(names)}`;
  await sql.end();
}
