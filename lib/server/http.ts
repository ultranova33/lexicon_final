import { NextResponse } from 'next/server';
import { currentUser } from './auth';

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
export const fail = (message: string, status = 400) => json({ error: message }, status);

/** Writes must come from our own pages. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

type User = NonNullable<Awaited<ReturnType<typeof currentUser>>>;
type Body = Record<string, unknown>;

async function readBody(req: Request): Promise<Body | null> {
  const text = await req.text();
  if (text.length > 100_000) return null;
  try {
    const value = JSON.parse(text || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? (value as Body) : null;
  } catch {
    return null;
  }
}

export async function guard(run: () => Promise<Response>) {
  try {
    return await run();
  } catch (error) {
    // log the type of failure only, never request contents or connection details
    console.error('request failed:', error instanceof Error ? error.name : 'unknown');
    return fail('Something went wrong on our side. Try again.', 500);
  }
}

/** A write anyone may call (sign up, log in). */
export const open = (handler: (body: Body, req: Request) => Promise<Response>) => async (req: Request) => {
  if (!sameOrigin(req)) return fail('Request blocked.', 403);
  const body = await readBody(req);
  if (!body) return fail('That request did not make sense.');
  return guard(() => handler(body, req));
};

/** A write only a signed in reader may call. */
export const signedIn = (handler: (user: User, body: Body) => Promise<Response>) =>
  open(async (body) => {
    const user = await currentUser();
    return user ? handler(user, body) : fail('Please log in again.', 401);
  });
