'use client';
// Things that depend on the phone or browser: theme, installing and push reminders.
import { useEffect, useState } from 'react';
import { post } from './store';

export type Theme = 'system' | 'light' | 'dark';

export const savedTheme = (): Theme => (localStorage.getItem('lx.theme') as Theme | null) ?? 'system';
export function setTheme(theme: Theme) {
  if (theme === 'system') localStorage.removeItem('lx.theme');
  else localStorage.setItem('lx.theme', theme);
  const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111113' : '#FBF5E9');
}

export const isIos = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

type InstallEvent = Event & { prompt: () => Promise<void> };
let pendingInstall: InstallEvent | null = null;
if (typeof window !== 'undefined') {
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    pendingInstall = e as InstallEvent;
    dispatchEvent(new Event('lx-install'));
  });
}
/** Returns a function that shows the browser's install prompt, when the browser offers one. */
export function useInstall() {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    const update = () => setAvailable(pendingInstall !== null);
    update();
    addEventListener('lx-install', update);
    return () => removeEventListener('lx-install', update);
  }, []);
  return available ? async () => { await pendingInstall?.prompt(); pendingInstall = null; setAvailable(false); } : null;
}

const PUSH_FLAG = 'lx.push'; // set while reminders are wanted on this device

export type PushStatus = 'on' | 'off' | 'blocked' | 'install-first' | 'unsupported';

export async function pushStatus(): Promise<PushStatus> {
  if (isIos() && !isInstalled()) return 'install-first';
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || typeof Notification === 'undefined') return 'unsupported';
  if (Notification.permission === 'denied') return 'blocked';
  const registration = await navigator.serviceWorker.getRegistration();
  if (!registration) return 'unsupported';
  return (await registration.pushManager.getSubscription()) && Notification.permission === 'granted' ? 'on' : 'off';
}

const keyBytes = (base64: string) =>
  Uint8Array.from(atob(base64.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** Call from a button tap: iPhone only asks for permission then. */
export async function enablePush(publicKey: string) {
  if ((await Notification.requestPermission()) !== 'granted') throw new Error('Notifications were not allowed.');
  await subscribe(publicKey);
}

async function subscribe(publicKey: string) {
  const registration = await navigator.serviceWorker.ready;
  const key = keyBytes(publicKey);
  let existing = await registration.pushManager.getSubscription();
  // a subscription made with another key can never receive our messages (the push service answers 403), so replace it
  const old = existing?.options.applicationServerKey;
  if (existing && old && !(old.byteLength === key.length && new Uint8Array(old).every((b, i) => b === key[i]))) {
    await existing.unsubscribe();
    existing = null;
  }
  const subscription = existing ?? (await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }));
  await post('/api/push', subscription.toJSON());
  localStorage.setItem(PUSH_FLAG, publicKey);
}

/**
 * Phones sometimes replace or drop a subscription. Each time the app opens, tell the server
 * the current one, so reminders keep arriving.
 */
export async function refreshPush(publicKey: string) {
  if (!localStorage.getItem(PUSH_FLAG) || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  if (await navigator.serviceWorker?.getRegistration()) await subscribe(publicKey); // no prompt without a tap
}

export async function sendTestPush() {
  const subscription = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
  if (!subscription) throw new Error('Turn reminders on for this device first.');
  await post('/api/push', { test: true, endpoint: subscription.endpoint });
}

export async function disablePush() {
  localStorage.removeItem(PUSH_FLAG);
  const subscription = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
  if (!subscription) return;
  await post('/api/push', { remove: true, endpoint: subscription.endpoint });
  await subscription.unsubscribe();
}
