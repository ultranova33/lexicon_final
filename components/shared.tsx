'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { localDay } from '@/lib/day';
import { hasBiz, MODE_LABELS } from '@/lib/modes';
import { evaluateStreak } from '@/lib/streak';
import type { Content, State } from '@/lib/types';
import { Die, I } from './art';
import { memory, type Nav } from './nav';
import type { Store } from './store';

export type Props = { content: Content; state: State; store: Store; nav: Nav };

export function useProgress(state: State) {
  const today = localDay(Date.now(), state.user.timezone);
  return useMemo(() => {
    const perDay = new Map<string, string[]>();
    for (const r of state.reads) perDay.set(r.day, [...(perDay.get(r.day) ?? []), r.slug]);
    return {
      today,
      perDay,
      read: new Set(state.reads.map((r) => r.slug)),
      weak: new Set(state.weak.map((w) => w.slug)),
      streak: evaluateStreak(perDay.keys(), today),
    };
  }, [state.reads, state.weak, today]);
}

export function Sheet({ onClose, children, label }: { onClose: () => void; children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close.current(); };
    addEventListener('keydown', key);
    return () => { removeEventListener('keydown', key); before?.focus?.(); };
  }, []);
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <section className="sheet" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} ref={ref}>
        <div className="grab" />
        {children}
      </section>
    </>
  );
}

/** The scrolling middle of a page. Remembers where you were. */
export function Page({ name, children, gap, className = '' }: { name: string; children: React.ReactNode; gap?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current && memory.scroll[name] !== undefined) ref.current.scrollTop = memory.scroll[name];
  }, [name]);
  return (
    <div className={`content stack ${className}`} ref={ref} style={gap ? { gap } : undefined} onScroll={(e) => { memory.scroll[name] = e.currentTarget.scrollTop; }}>
      {children}
    </div>
  );
}

const TABS = [['home', 'Home'], ['explore', 'Explore'], ['progress', 'Progress']] as const;
let lastTab = 0;

export function Shell({ page, nav, onSurprise, children }: { page: 'home' | 'explore' | 'progress'; nav: Nav; onSurprise: () => void; children: React.ReactNode }) {
  const at = TABS.findIndex(([p]) => p === page);
  const [glide, setGlide] = useState(lastTab);
  const [rolling, setRolling] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setGlide(at));
    lastTab = at;
    return () => cancelAnimationFrame(frame);
  }, [at]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const roll = () => {
    if (rolling) return;
    setRolling(true);
    timer.current = setTimeout(() => { setRolling(false); onSurprise(); }, 550);
  };
  return (
    <section className="screen railed">
      {children}
      <nav className="dock" aria-label="Main">
        <div className="tabs" style={{ '--at': glide } as React.CSSProperties}>
          <span className="glider" />
          {TABS.map(([p, label]) => (
            <button key={p} className={p === page ? 'on' : ''} aria-current={p === page ? 'page' : undefined} onClick={() => p !== page && nav.go(p)}>
              {I[p]}{label}
            </button>
          ))}
        </div>
        <button className={`square${rolling ? ' roll' : ''}`} aria-label="Surprise Me" title="Surprise Me" onClick={roll}>
          <Die />
        </button>
      </nav>
    </section>
  );
}

/** A row of chips with arrows that show there is more to swipe to. */
export function Scroller({ children, selected }: { children: React.ReactNode; selected?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: false });
  const measure = () => {
    const el = row.current;
    if (el) setEdge({ left: el.scrollLeft >= 8, right: el.scrollLeft + el.clientWidth <= el.scrollWidth - 8 });
  };
  useEffect(() => {
    const el = row.current;
    const on = el?.querySelector<HTMLElement>('.on');
    if (el && on) el.scrollLeft += on.getBoundingClientRect().left - el.getBoundingClientRect().left - 20;
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [selected]);
  const move = (dir: number) => { const el = row.current; if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' }); };
  return (
    <div className="scroller">
      <button className="nudge left" aria-label="Scroll left" hidden={!edge.left} onClick={() => move(-1)}>{I.back}</button>
      <div className="chips" ref={row} onScroll={measure}>{children}</div>
      <button className="nudge right" aria-label="More topics" hidden={!edge.right} onClick={() => move(1)}>{I.right}</button>
    </div>
  );
}

/** Tech or Business, with a sliding highlight. Hidden until there are Business articles to read. */
export function ModeSwitch({ content, state, store }: Pick<Props, 'content' | 'state' | 'store'>) {
  if (!hasBiz(content.tracks)) return null;
  const mode = state.user.mode;
  return (
    <div className="switch2" data-at={mode === 'biz' ? 1 : 0} role="group" aria-label="What to read">
      <span className="glide" />
      {MODE_LABELS.map(([m, label]) => (
        <button key={m} className={mode === m ? 'on' : ''} aria-pressed={mode === m} onClick={() => mode !== m && void store.savePrefs({ mode: m }).catch(() => {})}>{label}</button>
      ))}
    </div>
  );
}

/** Marks the page so Business gets its own colours. */
export function useSide(mode: string) {
  useEffect(() => {
    document.documentElement.dataset.side = mode;
    return () => { delete document.documentElement.dataset.side; };
  }, [mode]);
}

/** Heatmap colour for a day: blue for Tech, navy for Business, green when both were read. */
export function daySide(slugs: string[] | undefined, content: Content): '' | 's-t' | 's-b' | 's-x' {
  if (!slugs?.length) return '';
  const sides = new Set(slugs.map((s) => (content.tracks.find((t) => t.id === content.topics.find((x) => x.slug === s)?.track)?.mode === 'biz' ? 'b' : 't')));
  return sides.size > 1 ? 's-x' : sides.has('b') ? 's-b' : 's-t';
}
