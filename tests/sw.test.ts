// Runs public/sw.js with a stand-in for the browser, to check what a phone would do with a push.
import fs from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

function worker(windows: { postMessage: ReturnType<typeof vi.fn>; focus: ReturnType<typeof vi.fn> }[] = []) {
  const handlers: Record<string, (event: unknown) => void> = {};
  const self = {
    location: { origin: 'https://lexicon.example' },
    addEventListener: (type: string, handler: (event: unknown) => void) => { handlers[type] = handler; },
    registration: { showNotification: vi.fn().mockResolvedValue(undefined) },
    clients: { matchAll: vi.fn().mockResolvedValue(windows), openWindow: vi.fn().mockResolvedValue(undefined) },
  };
  vm.runInNewContext(fs.readFileSync('public/sw.js', 'utf8'), { self, URL, Promise, setTimeout });
  const fire = async (type: string, event: object) => {
    let done: Promise<unknown> = Promise.resolve();
    handlers[type]({ ...event, waitUntil: (p: Promise<unknown>) => { done = p; } });
    await done;
  };
  return { self, fire };
}
const tap = (url: string) => ({ notification: { close: vi.fn(), data: { url } } });

describe('service worker reminders', () => {
  it('shows the message it was sent', async () => {
    const { self, fire } = worker();
    await fire('push', { data: { json: () => ({ title: 'Lexicon', body: 'Next stop: DNS.', url: '/#/read/dns-resolution' }) } });
    expect(self.registration.showNotification).toHaveBeenCalledWith('Lexicon', expect.objectContaining({
      body: 'Next stop: DNS.', badge: '/icons/badge-96.png', renotify: true, data: { url: '/#/read/dns-resolution' },
    }));
  });
  it('still shows something for an unreadable push, which iPhone requires', async () => {
    const { self, fire } = worker();
    await fire('push', { data: null });
    expect(self.registration.showNotification).toHaveBeenCalledTimes(1);
  });
  it('opens the article when the app is closed', async () => {
    const { self, fire } = worker();
    await fire('notificationclick', tap('/#/read/dns-resolution'));
    expect(self.clients.openWindow).toHaveBeenCalledWith('https://lexicon.example/#/read/dns-resolution');
  });
  it('moves the running app to the article', async () => {
    const open = { postMessage: vi.fn(), focus: vi.fn().mockResolvedValue(undefined) };
    const { self, fire } = worker([open]);
    await fire('notificationclick', tap('/#/read/dns-resolution'));
    expect(open.postMessage).toHaveBeenCalledWith({ type: 'lexicon-open', hash: '#/read/dns-resolution' });
    expect(open.focus).toHaveBeenCalled();
    expect(self.clients.openWindow).not.toHaveBeenCalled();
  });
  it('never opens another site', async () => {
    const { self, fire } = worker();
    await fire('notificationclick', tap('https://evil.example/'));
    expect(self.clients.openWindow).not.toHaveBeenCalled();
  });
});
