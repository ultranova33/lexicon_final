'use client';
import { useState } from 'react';
import { effectiveMode, visibleTracks } from '@/lib/modes';
import { findAbbr, searchTopics } from '@/lib/search';
import type { Topic, Track } from '@/lib/types';
import { I } from './art';
import { memory } from './nav';
import { ModeSwitch, Page, Scroller, useProgress, type Props } from './shared';

const ASK = ['why is my query slow', 'charged twice for one order', 'running out of memory'];
const BIZ_ASK = ['who makes the chips', 'how does a card network earn', 'what is a holding company'];
const ORIGINS = [['', 'All companies'], ['in', 'Indian'], ['world', 'Global']] as const;
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function Explore({ content, state, store, nav }: Props) {
  const p = useProgress(state);
  const [query, setQuery] = useState(memory.explore.query);
  const [picked, setFilter] = useState(memory.explore.filter);
  const type = (v: string) => { memory.explore.query = v; setQuery(v); };
  const choose = (v: string) => { memory.explore.filter = v; setFilter(v); };
  const [origin, setOrigin] = useState('');
  const q = query.trim();
  const mode = effectiveMode(state.user.mode, content.tracks);
  const side = mode === 'biz' ? origin : '';
  // Indian means the company card lists India. Money basics have no company, so they show under both.
  const keep = (t: Topic) => {
    const card = content.articles[t.slug]?.card;
    return !side || !card || (card.country ?? '').includes('India') === (side === 'in');
  };
  const tracks = visibleTracks(content.tracks, mode).filter((t) => !side || content.topics.some((x) => x.track === t.id && keep(x)));
  const filter = tracks.some((t) => t.id === picked) ? picked : '';
  const ask = mode === 'biz' ? BIZ_ASK : ASK;

  const item = (t: Topic) => {
    const track = content.tracks.find((x) => x.id === t.track)!;
    return (
      <button key={t.slug} className="item" style={{ '--c': track.color } as React.CSSProperties} onClick={() => nav.go(`read/${t.slug}`, 'explore')}>
        <span className="num">{p.read.has(t.slug) ? '✓' : track.mode === 'biz' ? '•' : t.order}</span>
        <span style={{ flex: 1 }}><b>{t.title}</b><span className="small">{track.name} · {track.mode === 'biz' ? t.sub : LEVELS[t.level - 1]}</span></span>
        {I.right}
      </button>
    );
  };

  let results: React.ReactNode;
  if (q) {
    const hits = searchTopics(q, content).filter((t) => (!filter || t.track === filter) && keep(t));
    results = hits.length
      ? hits.map(item)
      : <p className="small" style={{ margin: '20px 0' }}>Nothing for that yet. Try a simpler word{filter ? ' or tap All' : ''}.</p>;
  } else if (filter) {
    const line = content.topics.filter((t) => t.track === filter && keep(t));
    results = line.map((t, i) => (
      <div key={t.slug}>
        {t.sub !== line[i - 1]?.sub && <p className="sub">{t.sub}</p>}
        {item(t)}
      </div>
    ));
  } else {
    const card = (track: Track) => {
      const all = content.topics.filter((t) => t.track === track.id && keep(t));
      const done = all.filter((t) => p.read.has(t.slug)).length;
      return (
        <button key={track.id} className="card topic" style={{ '--c': track.color } as React.CSSProperties} onClick={() => choose(track.id)}>
          <em />
          <span className="what">
            <b>{track.name}</b>
            <span className="mini"><i style={{ width: `${(done / all.length) * 100}%` }} /></span>
          </span>
          <span className="small">{done} of {all.length}</span>
          {I.right}
        </button>
      );
    };
    const groups = [...new Set(tracks.map((t) => t.group ?? ''))];
    results = (
      <div className="topics">
        {groups.map((g) => (
          <div key={g} className="sector">
            {g && groups.length > 1 && <p className="sub">{g}</p>}
            {tracks.filter((t) => (t.group ?? '') === g).map(card)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <Page name="explore" gap={10}>
      <h1 className="title">Explore</h1>
      <ModeSwitch content={content} state={state} store={store} />
      <label className="search">
        {I.search}
        <input type="search" value={query} placeholder={mode === 'biz' ? 'Try “who makes the chips”' : 'Try “charged twice”'} aria-label="Search all articles" autoComplete="off" onChange={(e) => type(e.target.value)} />
      </label>
      {q && findAbbr(q, content.abbr).map((k) => (
        <div className="def" key={k}><b>{k}</b> <span>{content.abbr[k][0]}</span><p>{content.abbr[k][1]}</p></div>
      ))}
      {mode === 'biz' && (
        <div className="origin" role="group" aria-label="Show companies">
          {ORIGINS.map(([id, name]) => (
            <button key={id} className={`pill${origin === id ? ' on' : ''}`} aria-pressed={origin === id} onClick={() => setOrigin(id)}>{name}</button>
          ))}
        </div>
      )}
      {(mode !== 'biz' || filter || q) && <Scroller>
        {[{ id: '', name: 'All', color: '' }, ...tracks].map((t) => (
          <button key={t.id} className={`pill${filter === t.id ? ' on' : ''}`} aria-pressed={filter === t.id} onClick={() => choose(t.id)}>
            {t.id && <i className="dotc" style={{ '--c': t.color } as React.CSSProperties} />}{t.name}
          </button>
        ))}
      </Scroller>}
      {!q && !filter && (
        <div style={{ flex: 'none' }}>
          <p className="small">Try asking</p>
          <div className="try">{ask.map((s) => <button key={s} className="pill" onClick={() => type(s)}>{s}</button>)}</div>
        </div>
      )}
      <div aria-live="polite" style={{ flex: 'none' }}>{results}</div>
    </Page>
  );
}
