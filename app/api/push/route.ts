import { and, eq } from 'drizzle-orm';
import { db } from '@/lib/server/db';
import { fail, json, signedIn } from '@/lib/server/http';
import { pushReady, sendPush } from '@/lib/server/push';
import { pushSubscriptions } from '@/lib/server/schema';

// the server will send requests to this address, so only accept real push services
const PUSH_HOSTS = /(^|\.)(googleapis\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
function allowed(endpoint: string) {
  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' && PUSH_HOSTS.test(url.hostname) && endpoint.length < 1000;
  } catch {
    return false;
  }
}

export const POST = signedIn(async (user, body) => {
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint : '';
  if (body.remove === true) {
    await db().delete(pushSubscriptions).where(and(eq(pushSubscriptions.endpoint, endpoint), eq(pushSubscriptions.userId, user.id)));
    return json({ ok: true });
  }
  if (body.test === true) {
    const [sub] = await db().select().from(pushSubscriptions)
      .where(and(eq(pushSubscriptions.endpoint, endpoint), eq(pushSubscriptions.userId, user.id))).limit(1);
    if (!sub || !pushReady()) return fail('Turn reminders on for this device first.');
    const result = await sendPush(sub, { title: 'Lexicon', body: 'Test reminder. If you can read this, reminders work on this device.', url: '/' });
    if (result.ok) return json({ ok: true });
    if (result.gone) return fail('This device’s subscription expired. Turn reminders off and on again.', 410);
    return fail(`The push service refused it (code ${result.status ?? 'none'}).`, 502);
  }
  const keys = body.keys as { p256dh?: unknown; auth?: unknown } | undefined;
  if (!allowed(endpoint) || typeof keys?.p256dh !== 'string' || typeof keys.auth !== 'string' || keys.p256dh.length > 200 || keys.auth.length > 100) {
    return fail('This browser sent a subscription we cannot use.');
  }
  const row = { endpoint, userId: user.id, p256dh: keys.p256dh, auth: keys.auth };
  await db().insert(pushSubscriptions).values(row).onConflictDoUpdate({ target: pushSubscriptions.endpoint, set: row });
  return json({ ok: true });
});
