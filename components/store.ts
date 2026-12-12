'use client';
// Saved progress: shows what is cached at once, then syncs with the server.
// Reading offline queues events on the device until the server has them.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { applyPending } from '@/lib/progress';
import type { State, SyncEvent } from '@/lib/types';

const STATE = 'lx.state';
const QUEUE = 'lx.queue';
const SYNC_EVERY = 20_000;
type Queued = SyncEvent & { username: string };

const load = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') as T;
  } catch {
    return fallback;
  }
};
const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: the app still works while open
  }
};

export const newId = () =>
  typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
export const deviceTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

export async function post<T = { ok: true }>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  } catch {
    throw new Error('You are offline. Try again when you have signal.');
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new Error(data.error ?? 'Something went wrong. Try again.');
  return data as T;
}

export function useStore() {
  const [server, setServer] = useState<State | null>(null);
  const [queue, setQueue] = useState<Queued[]>([]);
  const [status, setStatus] = useState<'loading' | 'out' | 'ready' | 'unreachable'>('loading');
  const [online, setOnline] = useState(true);
  const busy = useRef(false);
  const again = useRef(false);

  const refresh = useCallback(async () => {
    if (busy.current) {
      again.current = true;
      return;
    }
    busy.current = true;
    const cached = load<State | null>(STATE, null);
    try {
      const mine = load<Queued[]>(QUEUE, []).filter((e) => e.username === cached?.user.username).slice(0, 200);
      const res = mine.length
        ? await fetch('/api/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: cached!.user.username, timezone: deviceTimeZone(), events: mine }),
          })
        : await fetch('/api/state', { cache: 'no-store' });
      if (res.status === 401) {
        localStorage.removeItem(STATE);
        setServer(null);
        setStatus('out');
      } else if (res.status === 409 && mine.length) {
        // the session now belongs to someone else: forget the stale cache and load theirs
        localStorage.removeItem(STATE);
        again.current = true;
      } else if (res.ok) {
        const next = (await res.json()) as State;
        const sent = new Set(mine.map((e) => e.id));
        const left = load<Queued[]>(QUEUE, []).filter((e) => !sent.has(e.id));
        save(QUEUE, left);
        save(STATE, next);
        setQueue(left);
        setServer(next);
        setStatus('ready');
        setOnline(true);
        if (!mine.length && next.user.timezone !== deviceTimeZone()) {
          await post('/api/sync', { username: next.user.username, timezone: deviceTimeZone(), events: [] }).catch(() => {});
        }
      } else if (!cached) setStatus('unreachable');
    } catch {
      setOnline(false);
      if (!cached) setStatus('unreachable');
    } finally {
      busy.current = false;
      if (again.current) {
        again.current = false;
        void refresh();
      }
    }
  }, []);

  useEffect(() => {
    const cached = load<State | null>(STATE, null);
    if (cached) {
      setServer(cached);
      setQueue(load<Queued[]>(QUEUE, []));
      setStatus('ready');
    }
    setOnline(navigator.onLine);
    void refresh();
    const back = () => { setOnline(true); void refresh(); };
    const gone = () => setOnline(false);
    // Keeps devices in step: ask again on coming back to the app, and every so often while it is open.
    // Only when signed in here, so the sign up screens (and the recovery code) are never swept away.
    const catchUp = () => { if (document.visibilityState === 'visible' && load<State | null>(STATE, null)) void refresh(); };
    const timer = setInterval(() => { if (navigator.onLine) catchUp(); }, SYNC_EVERY);
    addEventListener('online', back);
    addEventListener('offline', gone);
    document.addEventListener('visibilitychange', catchUp);
    addEventListener('focus', catchUp);
    addEventListener('pageshow', catchUp);
    return () => {
      clearInterval(timer);
      removeEventListener('online', back);
      removeEventListener('offline', gone);
      document.removeEventListener('visibilitychange', catchUp);
      removeEventListener('focus', catchUp);
      removeEventListener('pageshow', catchUp);
    };
  }, [refresh]);

  const state = useMemo(
    () => (server ? applyPending(server, queue.filter((e) => e.username === server.user.username)) : null),
    [server, queue],
  );

  const record = useCallback((event: SyncEvent) => {
    const username = load<State | null>(STATE, null)?.user.username;
    if (!username) return;
    const next = [...load<Queued[]>(QUEUE, []), { ...event, username }];
    save(QUEUE, next);
    setQueue(next);
    void refresh();
  }, [refresh]);

  const savePrefs = useCallback(async (change: Partial<Pick<State['user'], 'reminders' | 'mode'>>) => {
    if (change.mode) {
      // the switch should answer at once; the server catches up (and a refresh undoes it if it fails)
      setServer((s) => {
        if (!s) return s;
        const next = { ...s, user: { ...s.user, mode: change.mode! } };
        save(STATE, next);
        return next;
      });
    }
    try {
      await post('/api/prefs', change);
    } catch (error) {
      void refresh();
      throw error;
    }
    setServer((s) => {
      if (!s) return s;
      const next = { ...s, user: { ...s.user, ...change } };
      save(STATE, next);
      return next;
    });
  }, [refresh]);

  const logout = useCallback(async () => {
    const subscription = await navigator.serviceWorker?.getRegistration().then((r) => r?.pushManager.getSubscription()).catch(() => null);
    await post('/api/logout', { endpoint: subscription?.endpoint });
    await subscription?.unsubscribe().catch(() => {});
    localStorage.removeItem(STATE);
    localStorage.removeItem('lx.push');
    setServer(null);
    setStatus('out');
  }, []);

  return { state, status, online, pending: queue.length, refresh, record, savePrefs, logout };
}
export type Store = ReturnType<typeof useStore>;
