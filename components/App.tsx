'use client';
import { useCallback, useEffect, useState } from 'react';
import { effectiveMode, visibleTracks } from '@/lib/modes';
import type { Content } from '@/lib/types';
import Auth from './Auth';
import { Logo } from './art';
import { refreshPush } from './device';
import Explore from './Explore';
import Home from './Home';
import { forgetScreens, useNav } from './nav';
import Profile from './Profile';
import Progress from './Progress';
import Reader from './Reader';
import Revise from './Revise';
import { Shell, useSide } from './shared';
import { useStore } from './store';

export default function App() {
  const store = useStore();
  const nav = useNav();
  const [content, setContent] = useState<Content | null>(null);
  const [broken, setBroken] = useState(false);
  const [profile, setProfile] = useState(false);
  const { route } = nav;

  const loadContent = useCallback(() => {
    setBroken(false);
    fetch('/data/content.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('missing'))))
      .then(setContent)
      .catch(() => setBroken(true));
  }, []);

  useEffect(() => {
    loadContent();
    // the service worker is for real builds; in development it would serve stale files
    if (process.env.NODE_ENV === 'production') navigator.serviceWorker?.register('/sw.js').catch(() => {});
  }, [loadContent]);

  useEffect(() => { setProfile(false); }, [route.page]);

  // a tapped reminder opens its article in the app that is already running
  const { go } = nav;
  useEffect(() => {
    const open = (event: MessageEvent) => {
      if (event.data?.type !== 'lexicon-open') return;
      go(String(event.data.hash || '').replace(/^#\/?/, '') || 'home', 'link');
    };
    navigator.serviceWorker?.addEventListener('message', open);
    return () => navigator.serviceWorker?.removeEventListener('message', open);
  }, [go]);

  useSide(content && store.state ? effectiveMode(store.state.user.mode, content.tracks) : 'tech');

  const pushKey = store.state?.pushKey;
  useEffect(() => {
    if (pushKey) refreshPush(pushKey).catch(() => {}); // offline is fine, it retries next time
  }, [pushKey]);

  if (broken || store.status === 'unreachable') {
    return (
      <main className="app">
        <section className="screen centre">
          <h1 className="title">Can&apos;t reach Lexicon</h1>
          <p>Open it once with a connection and it will work offline after that.</p>
          <button className="btn primary" onClick={() => { loadContent(); void store.refresh(); }}>Try again</button>
        </section>
      </main>
    );
  }
  if (!content || store.status === 'loading') {
    return <main className="app"><section className="screen centre" aria-busy="true"><div className="boot" style={{ width: 120, height: 120 }}><Logo /></div></section></main>;
  }
  if (store.status === 'out' || !store.state) {
    return <main className="app"><Auth content={content} onDone={() => { forgetScreens(); nav.go('home', 'home', true); void store.refresh(); }} /></main>;
  }

  const props = { content, state: store.state, store, nav };
  const surprise = () => {
    const read = new Set(store.state!.reads.map((r) => r.slug));
    const shown = new Set(visibleTracks(content.tracks, effectiveMode(store.state!.user.mode, content.tracks)).map((t) => t.id));
    const mine = content.topics.filter((t) => shown.has(t.track));
    const unread = mine.filter((t) => !read.has(t.slug));
    const pool = unread.length ? unread : mine;
    nav.go(`read/${pool[Math.floor(Math.random() * pool.length)].slug}`, 'surprise');
  };

  let screen: React.ReactNode;
  const topic = route.page === 'read' ? content.topics.find((t) => t.slug === route.slug) : undefined;
  if (topic) {
    screen = <Reader key={topic.slug} {...props} topic={topic} article={content.articles[topic.slug]} />;
  } else if (route.page === 'revise') {
    screen = <Revise {...props} />;
  } else {
    const page = route.page === 'explore' || route.page === 'progress' ? route.page : 'home';
    screen = (
      <Shell key={page} page={page} nav={nav} onSurprise={surprise}>
        {page === 'home' ? <Home {...props} onProfile={() => setProfile(true)} /> : page === 'explore' ? <Explore {...props} /> : <Progress {...props} />}
      </Shell>
    );
  }

  return (
    <main className="app">
      {screen}
      {profile && <Profile {...props} onClose={() => setProfile(false)} />}
    </main>
  );
}
