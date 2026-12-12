// Offline reading and push reminders. Hand written on purpose: small and easy to follow.
const CACHE = 'lexicon-v5';
const ALWAYS = ['/', '/data/content.json', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png'];

// Download the whole app and every article on install, so it opens with no signal.
async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(ALWAYS);
  const html = await (await cache.match('/')).text();
  const files = new Set(html.match(/\/_next\/static\/[^"'\\\s)]+/g) || []);
  // fonts are referenced from inside the stylesheets
  for (const sheet of [...files].filter((f) => f.endsWith('.css'))) {
    const response = await fetch(sheet);
    const css = await response.clone().text();
    await cache.put(sheet, response);
    for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      if (!url.startsWith('data:')) files.add(new URL(url, new URL(sheet, self.location.origin)).pathname);
    }
  }
  await Promise.all([...files].map(async (file) => {
    if (!(await cache.match(file))) await cache.add(file).catch(() => {});
  }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function store(request, response) {
  if (response.ok) await (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

// the page and the articles: freshest if the network answers quickly, saved copy on patchy signal
async function page(event, key = '/') {
  const fresh = fetch(event.request).then((r) => store(key, r));
  event.waitUntil(fresh.catch(() => {}));
  const saved = await caches.match(key);
  if (!saved) return fresh;
  const slow = new Promise((resolve) => setTimeout(() => resolve(saved), 3000));
  return Promise.race([fresh.then((r) => (r.ok ? r : saved)), slow]).catch(() => saved);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // account and progress requests always go to the network; the app queues them itself
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    if (url.pathname === '/') event.respondWith(page(event));
    return;
  }
  if (url.pathname.startsWith('/_next/static/')) {
    // file names change when contents change
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((r) => store(request, r))));
  } else if (url.pathname === '/data/content.json') {
    // new articles must show up on the next open, not the one after
    event.respondWith(page(event, request));
  } else if (url.pathname.startsWith('/data/') || url.pathname.startsWith('/icons/') || url.pathname === '/manifest.webmanifest') {
    const fresh = fetch(request).then((r) => store(request, r));
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith(caches.match(request).then((hit) => hit || fresh));
  }
});

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data.json();
  } catch {
    // a push with no readable body still has to show something
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'Lexicon', {
      body: data.body || "Today's read is ready.",
      icon: '/icons/icon-192.png',
      badge: '/icons/badge-96.png',
      tag: 'lexicon-reminder',
      renotify: true, // a newer reminder should still alert
      data: { url: data.url || '/' },
    }),
  );
});

// tapping a reminder opens that article
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/', self.location.origin);
  if (target.origin !== self.location.origin) return;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (windows) => {
      const open = windows[0];
      if (!open) return self.clients.openWindow(target.href);
      // ask the running app to move: navigating a window from here is unreliable on iPhone
      open.postMessage({ type: 'lexicon-open', hash: target.hash });
      return open.focus().catch(() => self.clients.openWindow(target.href));
    }),
  );
});
