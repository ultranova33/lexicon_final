import { hash, verify } from '@node-rs/argon2';
import { and, eq, gt, lt, sql } from 'drizzle-orm';
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { db } from './db';
import { loginAttempts, sessions, users } from './schema';

const COOKIE = 'lx_session';
const DAYS = 30;
const MAX_FAILURES = 5;
// generous, because a whole campus can share one address
const MAX_SIGNUPS = 40;
const FAILURE_WINDOW_MS = 15 * 60_000;

// the library's default algorithm is argon2id
export const hashSecret = (value: string) => hash(value, { memoryCost: 19_456, timeCost: 2, parallelism: 1 });
export const checkSecret = (stored: string, value: string) => verify(stored, value);

const tokenHash = (token: string) => crypto.createHash('sha256').update(token).digest('hex');

export function newRecoveryCode() {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no look-alikes
  const group = () => Array.from({ length: 4 }, () => letters[crypto.randomInt(letters.length)]).join('');
  return `${group()}-${group()}-${group()}`;
}
export const normaliseCode = (v: unknown) => (typeof v === 'string' ? v.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-') : '');

export async function startSession(userId: number) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + DAYS * 86_400_000);
  await db().delete(sessions).where(and(eq(sessions.userId, userId), lt(sessions.expiresAt, new Date())));
  await db().insert(sessions).values({ tokenHash: tokenHash(token), userId, expiresAt });
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', expires: expiresAt });
}

export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const rows = await db().select({ user: users }).from(sessions).innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, tokenHash(token)), gt(sessions.expiresAt, new Date()))).limit(1);
  return rows[0]?.user ?? null;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db().delete(sessions).where(eq(sessions.tokenHash, tokenHash(token)));
  jar.delete(COOKIE);
}

export async function endAllSessions(userId: number) {
  await db().delete(sessions).where(eq(sessions.userId, userId));
}

async function recentAttempts(key: string) {
  const since = new Date(Date.now() - FAILURE_WINDOW_MS);
  const [row] = await db().select({ n: sql<number>`count(*)::int` }).from(loginAttempts)
    .where(and(eq(loginAttempts.username, key), gt(loginAttempts.attemptedAt, since)));
  return row.n;
}
export const tooManyFailures = async (username: string) => (await recentAttempts(username)) >= MAX_FAILURES;

/** Counts this sign up against its network and says whether that network has made too many lately. */
export async function tooManySignups(ip: string) {
  // ':' cannot appear in a username, and only a hash of the address is kept, for 15 minutes
  const key = `signup:${tokenHash(ip)}`;
  if ((await recentAttempts(key)) >= MAX_SIGNUPS) return true;
  await recordFailure(key);
  return false;
}
export async function recordFailure(username: string) {
  await db().delete(loginAttempts).where(lt(loginAttempts.attemptedAt, new Date(Date.now() - FAILURE_WINDOW_MS)));
  await db().insert(loginAttempts).values({ username });
}
export async function clearFailures(username: string) {
  await db().delete(loginAttempts).where(eq(loginAttempts.username, username));
}
