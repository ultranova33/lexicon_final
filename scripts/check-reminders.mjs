// End to end check of the reminder sender against a running app and its real database.
//   npm run check:reminders
// It uses a made-up subscription at Google's push service, which answers "no such device".
// That proves the message is built, sent to the push service and its answer handled. It cannot
// prove that the signature is accepted or that a phone shows it: use "Send a test reminder" in the app for that.
// Do not run it against a live site with real readers: it triggers the scheduled sender.
import './env.mjs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import postgres from 'postgres';

const base = process.env.APP_URL || 'http://localhost:3000';
if (!/^http:\/\/localhost[:/]/.test(base + '/')) throw new Error('Only for a local app.');
const run = crypto.randomBytes(3).toString('hex');
const names = [`zz_check_r_${run}`, `zz_check_s_${run}`];
const password = crypto.randomBytes(12).toString('hex');
let passed = 0;
const ok = (label) => { passed++; console.log('ok  ', label); };

function client() {
  let cookie = '';
  return async (path, body, headers = {}) => {
    const res = await fetch(base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: base, ...(cookie ? { Cookie: cookie } : {}), ...headers },
      body: JSON.stringify(body),
    });
    const set = res.headers.getSetCookie().find((c) => c.startsWith('lx_session='));
    if (set) cookie = set.split(';')[0];
    return { status: res.status, data: await res.json().catch(() => ({})) };
  };
}
const device = () => {
  const keys = crypto.createECDH('prime256v1');
  return {
    endpoint: `https://fcm.googleapis.com/fcm/send/lexicon-check-${crypto.randomBytes(12).toString('hex')}`,
    keys: { p256dh: keys.generateKeys('base64url'), auth: crypto.randomBytes(16).toString('base64url') },
  };
};
const cron = () => client()('/api/cron/notify', {}, { 'x-cron-secret': process.env.CRON_SECRET });

// a reminder slot set to this very minute in India
const nowInIndia = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
const reminders = { morning: { on: true, time: nowInIndia }, evening: { on: false, time: '17:30' }, night: { on: false, time: '21:30' } };

const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
const logged = async (name) => (await sql`select slot from notification_log l join users u on u.id = l.user_id where u.username = ${name}`).map((r) => r.slot);
const subscribed = async (name) => (await sql`select 1 from push_subscriptions p join users u on u.id = p.user_id where u.username = ${name}`).length;
try {
  const due = client(), reader = client();
  for (const [c, username] of [[due, names[0]], [reader, names[1]]]) {
    assert.equal((await c('/api/signup', { username, password, timezone: 'Asia/Kolkata' })).status, 200);
    assert.equal((await c('/api/prefs', { reminders })).status, 200);
    assert.equal((await c('/api/push', device())).status, 200);
  }
  ok('two readers with reminders due now and a subscribed device');

  const read = { id: crypto.randomUUID(), type: 'read', slug: 'acid-properties', at: Date.now(), seconds: 90, wrong: [], right: [0, 1] };
  assert.equal((await reader('/api/sync', { username: names[1], timezone: 'Asia/Kolkata', events: [read] })).status, 200);

  const first = await cron();
  assert.equal(first.status, 200);
  console.log('     push service answered:', JSON.stringify(first.data));
  assert.deepEqual(await logged(names[0]), ['morning']);
  ok('the due reader gets the morning reminder');
  assert.deepEqual(await logged(names[1]), []);
  ok('the reader who already read gets nothing');

  assert.deepEqual(first.data.failed, []);
  assert.equal(first.data.removed, 1);
  assert.equal(await subscribed(names[0]), 0);
  ok('the push service answered "no such device", and that device was removed');

  assert.equal((await due('/api/push', device())).status, 200);
  const second = await cron();
  assert.deepEqual([second.data.sent, second.data.removed], [0, 0]);
  ok('the same reminder is never sent twice in a day');

  const gone = device();
  assert.equal((await due('/api/push', gone)).status, 200);
  assert.equal((await due('/api/push', { test: true, endpoint: gone.endpoint })).status, 410);
  assert.equal((await reader('/api/push', { test: true, endpoint: gone.endpoint })).status, 400);
  ok('test button reports an expired device, and only works on your own');

  console.log(`${passed} checks passed`);
} catch (error) {
  console.error('FAILED:', error.message);
  process.exitCode = 1;
} finally {
  await sql`delete from users where username in ${sql(names)}`;
  await sql.end();
}
