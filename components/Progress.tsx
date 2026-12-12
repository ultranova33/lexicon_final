'use client';
import { useEffect, useRef, useState } from 'react';
import { addDays, weekday } from '@/lib/day';
import { effectiveMode, onSide, visibleTracks } from '@/lib/modes';
import { revisionSize } from '@/lib/picks';
import type { Track } from '@/lib/types';
import { I } from './art';
import { memory } from './nav';
import { Scroller, useProgress, type Props, daySide } from './shared';

export default function Progress(props: Props) {
  const { state, nav } = props;
  const [view, setView] = useState(memory.progress.view);
  const [, setDrawn] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  // open on the topic read most recently
  const last = [...state.reads].sort((a, b) => b.at - a.at)[0];
  const mode = effectiveMode(state.user.mode, props.content.tracks);
  const tracks = visibleTracks(props.content.tracks, mode);
  const readHere = onSide(props.content, state.reads.map((r) => r.slug), mode);
  const weakHere = onSide(props.content, state.weak.map((w) => w.slug), mode).length;
  const has = (id?: string) => tracks.some((t) => t.id === id);
  const lastTrack = props.content.topics.find((t) => t.slug === last?.slug)?.track;
  const track = has(memory.progress.track) ? memory.progress.track : has(lastTrack) ? lastTrack! : tracks[0].id;
  const redraw = () => setDrawn((n) => n + 1);
  const show = (v: 'map' | 'calendar') => { memory.progress.view = v; delete memory.scroll.progress; setView(v); };

  // open where you left off, or where you are up to on the map
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (memory.scroll.progress !== undefined) { el.scrollTop = memory.scroll.progress; return; }
    el.scrollTop = 0;
    const next = el.querySelector('.node.next');
    if (view !== 'map' || !next) return;
    const below = next.getBoundingClientRect().top - el.getBoundingClientRect().top;
    if (below > el.clientHeight * 0.75) el.scrollTop = below - el.clientHeight / 2; // only if it is out of sight
  }, [view, track]);

  return (
    <div className="content stack" ref={box} onScroll={(e) => { memory.scroll.progress = e.currentTarget.scrollTop; }}>
      <h1 className="title">Progress</h1>
      <div className="seg" role="tablist">
        <button role="tab" aria-selected={view === 'map'} className={view === 'map' ? 'on' : ''} onClick={() => show('map')}>{mode === 'biz' ? 'Collection' : 'Flow map'}</button>
        <button role="tab" aria-selected={view === 'calendar'} className={view === 'calendar' ? 'on' : ''} onClick={() => show('calendar')}>Calendar</button>
      </div>
      {readHere.length > 0 && (
        <button className="btn" onClick={() => nav.go('revise', 'map')}>
          Revise {revisionSize(new Set(readHere))}{weakHere > 0 && ` · ${weakHere} weak ${weakHere === 1 ? 'spot' : 'spots'}`}
        </button>
      )}
      {view === 'calendar' ? <Calendar {...props} redraw={redraw} /> : mode === 'biz' ? <Collection {...props} tracks={tracks} /> : <FlowMap {...props} track={track} tracks={tracks} redraw={redraw} />}
    </div>
  );
}

// x positions make the S bend
const W = 316, X = [52, 104, 264, 212], HEAD = 52, ROW = 72;

function FlowMap({ content, state, nav, track, tracks, redraw }: Props & { track: string; tracks: Track[]; redraw: () => void }) {
  const p = useProgress(state);
  const tr = content.tracks.find((t) => t.id === track)!;
  const line = content.topics.filter((t) => t.track === track);
  const done = line.filter((t) => p.read.has(t.slug)).length;
  const next = line.find((t) => !p.read.has(t.slug));
  let y = 0;
  const rows: React.ReactNode[] = [];
  const stops: { x: number; y: number; read: boolean }[] = [];

  for (const sub of new Set(line.map((t) => t.sub))) {
    const nodes = line.filter((t) => t.sub === sub);
    const read = nodes.filter((t) => p.read.has(t.slug)).length;
    // a finished section folds away, unless something in it still needs revising
    const canFold = read === nodes.length && !nodes.some((t) => p.weak.has(t.slug));
    const id = `${track}|${sub}`;
    const folded = canFold && !memory.progress.unfolded.has(id);
    const label = <><b>{sub}</b><span>{read} of {nodes.length}{canFold ? (folded ? ' · show' : ' · hide') : ''}</span></>;
    const toggle = () => {
      const open = memory.progress.unfolded;
      if (!open.delete(id)) open.add(id);
      redraw();
    };
    rows.push(
      <div key={sub} className="sec" style={{ top: y }}>
        {canFold ? <button className="done" aria-expanded={!folded} onClick={toggle}>✓ {label}</button> : <div>{label}</div>}
      </div>,
    );
    y += HEAD;
    if (folded) continue;
    for (const t of nodes) {
      const x = X[(t.order - 1) % 4];
      const right = x < W / 2;
      const isRead = p.read.has(t.slug);
      const isWeak = p.weak.has(t.slug);
      const cls = isRead ? 'read' : t === next ? 'next' : '';
      stops.push({ x, y: y + ROW / 2, read: isRead });
      rows.push(
        <button key={t.slug} className={`node ${cls}${isWeak ? ' weak' : ''}${right ? '' : ' flip'}`} style={{ top: y }} onClick={() => nav.go(`read/${t.slug}`, 'map')}>
          <span className="stop" style={{ left: x - 20 }}>{isRead ? '✓' : t.order}</span>
          {isWeak && <span className="badge" style={{ left: x + 7 }} aria-hidden="true">!</span>}
          <span className="label" style={right ? { left: x + 32, right: 0 } : { left: 0, right: W - x + 30 }}>
            <b>{t.title}</b>
            {(cls || isWeak) && <small>{isWeak ? 'Missed a question' : isRead ? 'Read' : 'Up next'}</small>}
          </span>
        </button>,
      );
      y += ROW;
    }
  }

  return (
    <>
      <Scroller selected={track}>
        {tracks.map((t) => (
          <button key={t.id} className={`pill${t.id === track ? ' on' : ''}`} aria-pressed={t.id === track}
            onClick={() => { memory.progress.track = t.id; delete memory.scroll.progress; redraw(); }}>
            <i className="dotc" style={{ '--c': t.color } as React.CSSProperties} />{t.name}
          </button>
        ))}
      </Scroller>
      <div className="summary" style={{ '--c': tr.color } as React.CSSProperties}>
        <div className="row"><b>{tr.name}</b><span className="small">{done} of {line.length} read</span></div>
        <div className="mini"><i style={{ width: `${(done / line.length) * 100}%` }} /></div>
      </div>
      <div className="flow" style={{ '--c': tr.color, height: y } as React.CSSProperties}>
        <svg width={W} height={y} aria-hidden="true">
          {stops.slice(1).map((b, i) => {
            const a = stops[i];
            const bend = b.y - a.y; // full-height controls keep the line between rows, clear of titles
            return <path key={i} className={a.read && b.read ? 'lit' : ''} d={`M${a.x} ${a.y}C${a.x} ${a.y + bend} ${b.x} ${b.y - bend} ${b.x} ${b.y}`} />;
          })}
        </svg>
        {rows}
      </div>
    </>
  );
}

const format = (key: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${key}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });

function Calendar({ content, state, redraw }: Props & { redraw: () => void }) {
  const p = useProgress(state);
  const year = useRef<HTMLDivElement>(null);
  const month = memory.progress.month || `${p.today.slice(0, 7)}-01`;
  const picked = memory.progress.day || p.today;
  const cls = (day: string) => {
    return daySide(p.perDay.get(day), content) || (p.streak.frozen.has(day) ? 'ice' : '');
  };
  const shift = (by: number) => {
    const d = new Date(`${month}T00:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() + by);
    const next = d.toISOString().slice(0, 10);
    if (next <= p.today) { memory.progress.month = next; redraw(); }
  };
  const length = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).getUTCDate();
  const titles = (p.perDay.get(picked) ?? []).map((slug) => content.articles[slug]?.title ?? slug);
  const detail = titles.length ? titles.join(', ') : p.streak.frozen.has(picked) ? 'missed, saved by your freeze' : 'nothing read';
  // 52 full weeks plus this one, starting on a Monday
  const back = 364 + weekday(p.today);
  const days = Array.from({ length: back + 1 }, (_, i) => addDays(p.today, i - back));
  const total = state.reads.filter((r) => r.day >= days[0]).length;

  useEffect(() => { if (year.current) year.current.scrollLeft = 9999; }, []);

  return (
    <>
      <div className="stats">
        <div><b>{p.streak.streak}</b><span>day streak</span></div>
        <div><b>{p.streak.best}</b><span>best streak</span></div>
        <div><b>{total}</b><span>reads this year</span></div>
      </div>
      <div className="freeze">
        {I.ice}
        <span>{p.streak.freezeUsedOn
          ? `This week’s freeze was used on ${format(p.streak.freezeUsedOn, { weekday: 'long' })}. A new one arrives Monday.`
          : 'This week’s freeze is ready. It covers one missed day.'}</span>
      </div>
      <div style={{ flex: 'none' }}>
        <div className="row">
          <button className="icon" aria-label="Previous month" onClick={() => shift(-1)}>{I.back}</button>
          <b>{format(month, { month: 'long', year: 'numeric' })}</b>
          <button className="icon" aria-label="Next month" onClick={() => shift(1)}>{I.right}</button>
        </div>
        <div className="cal">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}
          {Array.from({ length: weekday(month) }, (_, i) => <span key={`gap${i}`} />)}
          {Array.from({ length }, (_, i) => {
            const day = addDays(month, i);
            return (
              <button key={day} className={`day ${cls(day)}${day === picked ? ' sel' : ''}`} disabled={day > p.today}
                aria-label={`${format(day, { day: 'numeric', month: 'long' })}, ${p.perDay.get(day)?.length ?? 0} read`}
                onClick={() => { memory.progress.day = day; redraw(); }}>
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
      <div className="legend">
        <span><i className="s-t" />Tech</span><span><i className="s-b" />Business</span><span><i className="s-x" />Both</span><span><i className="ice" />freeze used</span>
      </div>
      <p className="note">{format(picked, { day: 'numeric', month: 'short' })}: {detail}</p>
      <p className="small">Last 12 months</p>
      <div className="year" ref={year}>{days.map((day) => <i key={day} className={cls(day)} />)}</div>
    </>
  );
}

// Business has no route to follow, so progress is a collection: every company is a tile that fills in once read.
function Collection({ content, state, nav, tracks }: Pick<Props, 'content' | 'state' | 'nav'> & { tracks: Track[] }) {
  const p = useProgress(state);
  const ids = new Set(tracks.map((t) => t.id));
  const all = content.topics.filter((t) => ids.has(t.track));
  const done = all.filter((t) => p.read.has(t.slug)).length;
  return (
    <>
      <div className="summary" style={{ '--c': 'var(--ink)' } as React.CSSProperties}>
        <div className="row"><b>Your collection</b><span className="small">{done} of {all.length} read</span></div>
        <div className="mini"><i style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} /></div>
      </div>
      {tracks.map((tr) => {
        const line = all.filter((t) => t.track === tr.id);
        const n = line.filter((t) => p.read.has(t.slug)).length;
        return (
          <section key={tr.id} className="coll" style={{ '--c': tr.color } as React.CSSProperties}>
            <h3><i className="dotc" />{tr.name}<span>{n} of {line.length}</span></h3>
            <div className="tiles">
              {line.map((t) => (
                <button key={t.slug} className={`tile${p.read.has(t.slug) ? ' read' : ''}${p.weak.has(t.slug) ? ' weak' : ''}`} onClick={() => nav.go(`read/${t.slug}`, 'map')}>
                  {p.read.has(t.slug) && <span aria-hidden="true">✓ </span>}{t.title}{p.weak.has(t.slug) && <span className="sr"> (missed a question)</span>}
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
