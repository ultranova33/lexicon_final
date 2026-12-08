'use client';
import { useState } from 'react';
import { findAbbr, searchTopics } from '@/lib/search';
import type { Topic } from '@/lib/types';
import { I } from './art';
import { memory } from './nav';
import { Page, Scroller, useProgress, type Props } from './shared';

const ASK = ['why is my query slow', 'charged twice for one order', 'running out of memory'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function Explore({ content, state, nav }: Props) {
  const p = useProgress(state);
  const [query, setQuery] = useState(memory.explore.query);
  const [filter, setFilter] = useState(memory.explore.filter);
  const type = (v: string) => { memory.explore.query = v; setQuery(v); };
  const choose = (v: string) => { memory.explore.filter = v; setFilter(v); };
  const q = query.trim();

  const item = (t: Topic) => {
    const track = content.tracks.find((x) => x.id === t.track)!;
    return (
      <button key={t.slug} className="item" style={{ '--c': track.color } as React.CSSProperties} onClick={() => nav.go(`read/${t.slug}`, 'explore')}>
        <span className="num">{p.read.has(t.slug) ? '✓' : t.order}</span>
        <span style={{ flex: 1 }}><b>{t.title}</b><span className="small">{track.name} · {LEVELS[t.level - 1]}</span></span>
        {I.right}
      </button>
    );
  };

  let results: React.ReactNode;
  if (q) {
    const hits = searchTopics(q, content).filter((t) => !filter || t.track === filter);
    results = hits.length
      ? hits.map(item)
      : <p className="small" style={{ margin: '20px 0' }}>Nothing for that yet. Try a simpler word{filter ? ' or tap All' : ''}.</p>;
  } else if (filter) {
    const line = content.topics.filter((t) => t.track === filter);
    results = line.map((t, i) => (
      <div key={t.slug}>
        {t.sub !== line[i - 1]?.sub && <p className="sub">{t.sub}</p>}
        {item(t)}
      </div>
    ));
  } else {
    results = (
      <div className="topics">
        {content.tracks.map((track) => {
          const all = content.topics.filter((t) => t.track === track.id);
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
        })}
      </div>
    );
  }

  return (
    <Page name="explore" gap={10}>
      <h1 className="title">Explore</h1>
      <label className="search">
        {I.search}
        <input type="search" value={query} placeholder="Try “charged twice”" aria-label="Search all articles" autoComplete="off" onChange={(e) => type(e.target.value)} />
      </label>
      {q && findAbbr(q, content.abbr).map((k) => (
        <div className="def" key={k}><b>{k}</b> <span>{content.abbr[k][0]}</span><p>{content.abbr[k][1]}</p></div>
      ))}
      <Scroller>
        {[{ id: '', name: 'All', color: '' }, ...content.tracks].map((t) => (
          <button key={t.id} className={`pill${filter === t.id ? ' on' : ''}`} aria-pressed={filter === t.id} onClick={() => choose(t.id)}>
            {t.id && <i className="dotc" style={{ '--c': t.color } as React.CSSProperties} />}{t.name}
          </button>
        ))}
      </Scroller>
      {!q && !filter && (
        <div style={{ flex: 'none' }}>
          <p className="small">Try asking</p>
          <div className="try">{ASK.map((s) => <button key={s} className="pill" onClick={() => type(s)}>{s}</button>)}</div>
        </div>
      )}
      <div aria-live="polite" style={{ flex: 'none' }}>{results}</div>
    </Page>
  );
}
