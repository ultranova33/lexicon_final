'use client';
// Hash based navigation, so the whole app is one page that opens offline
// and the browser and Android back buttons still work.
import { useCallback, useEffect, useState } from 'react';

export type From = 'home' | 'byte' | 'explore' | 'surprise' | 'map' | 'article' | 'link';
export type Route =
  | { page: 'home' | 'explore' | 'progress' | 'revise'; from: From }
  | { page: 'read'; slug: string; from: From };

function parse(): Route {
  const from = ((history.state as { from?: From } | null)?.from ?? 'link') as From;
  const [page, slug] = location.hash.replace(/^#\/?/, '').split('/');
  if (page === 'read' && slug) return { page: 'read', slug, from };
  if (page === 'explore' || page === 'progress' || page === 'revise') return { page, from };
  return { page: 'home', from };
}

export function useNav() {
  const [route, setRoute] = useState<Route>({ page: 'home', from: 'link' });
  useEffect(() => {
    const read = () => setRoute(parse());
    read();
    addEventListener('popstate', read);
    addEventListener('hashchange', read);
    return () => { removeEventListener('popstate', read); removeEventListener('hashchange', read); };
  }, []);

  /** `replace` swaps the current screen, so Back skips it. */
  const go = useCallback((path: string, from: From = 'home', replace = false) => {
    const url = path === 'home' ? location.pathname : `#/${path}`;
    const inApp = replace ? ((history.state as { inApp?: boolean } | null)?.inApp ?? false) : true;
    history[replace ? 'replaceState' : 'pushState']({ from, inApp }, '', url);
    setRoute(parse());
  }, []);

  /** Close the current screen and return to the page it was opened from. */
  const close = useCallback(() => {
    if ((history.state as { inApp?: boolean } | null)?.inApp) history.back();
    else go('home', 'home', true);
  }, [go]);

  return { route, go, close };
}
export type Nav = ReturnType<typeof useNav>;

const freshProgress = () => ({ view: 'map' as 'map' | 'calendar', track: '', month: '', day: '', unfolded: new Set<string>() });

/** Screens remember their search, filter and scroll position while the app is open. */
export const memory = {
  explore: { query: '', filter: '' },
  progress: freshProgress(),
  scroll: {} as Record<string, number>,
};
export function forgetScreens() {
  memory.explore = { query: '', filter: '' };
  memory.progress = freshProgress();
  memory.scroll = {};
}
