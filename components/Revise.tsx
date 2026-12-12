'use client';
import { useState } from 'react';
import { effectiveMode, onSide } from '@/lib/modes';
import { pickRevision } from '@/lib/picks';
import { Agent, Chip, I } from './art';
import Question from './Question';
import type { Props } from './shared';
import { newId } from './store';

/** Five questions: past mistakes first, then a mix from what has been read. */
export default function Revise({ content, state, store, nav }: Props) {
  // chosen once, so answering does not reshuffle the round
  const side = effectiveMode(state.user.mode, content.tracks);
  const [items] = useState(() => {
    // only the side being read: a Tech round never pulls in Business questions, and the other way round
    const mine = new Set(onSide(content, [...state.weak.map((w) => w.slug), ...state.reads.map((r) => r.slug)], side));
    return pickRevision(state.weak.filter((w) => mine.has(w.slug)), state.reads.map((r) => r.slug).filter((s) => content.articles[s] && mine.has(s)));
  });
  const [at, setAt] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);
  const item = items[at];
  const article = item && content.articles[item.slug];

  const answer = (correct: boolean) => {
    setAnswered(correct);
    if (correct) setRight((n) => n + 1);
    store.record({ id: newId(), type: 'revise', slug: item.slug, q: item.q, correct, at: Date.now() });
  };
  const next = () => { setAt(at + 1); setAnswered(null); };

  return (
    <section className="screen">
      <div className="top">
        <button className="icon" aria-label="Close revision" onClick={nav.close}>{I.x}</button>
        <div className="progress"><i style={{ width: `${items.length ? (at / items.length) * 100 : 0}%` }} /></div>
      </div>

      {!items.length ? (
        <div className="content centre">
          <h1 className="title">Nothing to revise yet</h1>
          <p>Finish {side === 'biz' ? 'a Business' : 'a Tech'} article and its questions will show up here.</p>
        </div>
      ) : !item ? (
        <div className="content centre">
          <div style={{ width: 140, height: 140 }}>{side === 'biz' ? <Agent /> : <Chip />}</div>
          <h1 className="title">{right} of {items.length} right</h1>
          <p>{right === items.length ? 'Clean round.' : 'The ones you missed will come back next time.'}</p>
        </div>
      ) : (
        <div className="content" key={at}>
          <p className="small">{article.title}</p>
          <Question data={article.quiz[item.q]} label={`Question ${at + 1} of ${items.length}`} onAnswer={answer} />
          <button className="link" onClick={() => nav.go(`read/${item.slug}`, 'article')}>Read the article again</button>
        </div>
      )}

      <div className="foot">
        {item
          ? <button className={`btn ${answered === null ? 'waiting' : 'primary'}`} disabled={answered === null} onClick={next}>{at + 1 === items.length ? 'See your score' : 'Next question'}</button>
          : <button className="btn primary" onClick={nav.close}>Done</button>}
      </div>
    </section>
  );
}
