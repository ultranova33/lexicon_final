// Sending one push message. Shared by the scheduled reminders and the test button.
import { eq } from 'drizzle-orm';
import webpush from 'web-push';
import { db } from './db';
import { pushSubscriptions } from './schema';

export type Subscription = typeof pushSubscriptions.$inferSelect;
export type PushResult = { ok: true } | { ok: false; gone: boolean; status: number | null };

export const pushReady = () => Boolean(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);

export async function sendPush(sub: Subscription, payload: { title: string; body: string; url: string }): Promise<PushResult> {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, APP_URL } = process.env;
  // Apple rejects a subject that is not a real https or mailto address, so APP_URL matters in production
  const subject = APP_URL?.startsWith('https://') ? APP_URL : 'https://lexicon.invalid';
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify(payload),
      { TTL: 3600, urgency: 'high', timeout: 10_000, vapidDetails: { subject, publicKey: VAPID_PUBLIC_KEY!, privateKey: VAPID_PRIVATE_KEY! } },
    );
    return { ok: true };
  } catch (error) {
    const status = (error as { statusCode?: number }).statusCode ?? null;
    const gone = status === 404 || status === 410; // the device unsubscribed or expired
    if (gone) await db().delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, sub.endpoint));
    else console.error('push failed with status', status);
    return { ok: false, gone, status };
  }
}
