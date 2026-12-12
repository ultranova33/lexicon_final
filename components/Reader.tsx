'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { localDay } from '@/lib/day';
import { makeInline, renderBody } from '@/lib/markdown';
import { NOTICE_KEY, NOTICE_SHORT, NOTICE_TEXT, NOTICE_VERSION, sideOf } from '@/lib/modes';
import { nextUnread, skippedStops, todaysPick } from '@/lib/picks';
import { celebration } from '@/lib/streak';
import type { Article, Topic } from '@/lib/types';
import { Agent, Chip, I } from './art';
import Question from './Question';
import { Sheet, useProgress, type Props } from './shared';
import { newId, post } from './store';

type Open = { type: 'route' } | { type: 'notice' } | { type: 'abbr'; key: string } | { type: 'report' } | null;

export default function Reader({ content, state, store, nav, topic, article }: Props & { topic: Topic; article: Article }) {
  const p = useProgress(state);
  // only a jump ahead opens the route by itself; today's card follows the order
  const biz = content.tracks.find((t) => t.id === topic.track)?.mode === 'biz';
  // business reads have no fixed order, so no route; the first one opens with the education-only notice
  const [sheet, setSheet] = useState<Open>(() => {
    if (biz) return localStorage.getItem(NOTICE_KEY) === NOTICE_VERSION ? null : { type: 'notice' };
    return ['explore', 'surprise', 'map'].includes(nav.route.from) && !p.read.has(topic.slug) && skippedStops(content.topics, topic, p.read).length
      ? { type: 'route' } : null;
  });
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [scroll, setScroll] = useState({ pct: 4, reached: false });
  const [seconds, setSeconds] = useState(0);
  const [finished, setFinished] = useState<{ party: number } | null>(null);
  const page = useRef<HTMLElement>(null);

  const { lead, before, after } = useMemo(() => {
    const inline = makeInline(content.abbr, new Set());
    const leadHtml = inline(article.hook);
    const [a, b] = renderBody(article.body, inline);
    return { lead: leadHtml, before: a, after: b };
  }, [article, content.abbr]);

  const measure = () => {
    const el = page.current;
    if (!el) return;
    const room = el.scrollHeight - el.clientHeight;
    const pct = room <= 0 ? 100 : Math.min(100, Math.max(4, (el.scrollTop / room) * 100));
    setScroll((s) => ({ pct, reached: s.reached || pct > 96 }));
  };
  useEffect(measure, []);

  // time counts only while the page is actually on screen
  useEffect(() => {
    const timer = setInterval(() => { if (document.visibilityState === 'visible') setSeconds((s) => s + 1); }, 1000);
    return () => clearInterval(timer);
  }, []);

  const left = [0, 1].filter((i) => answers[i] === undefined).length;
  const ready = scroll.reached && left === 0;
  const label = ready ? 'Got it!'
    : left === 0 ? 'Scroll to the end'
    : scroll.pct > 55 ? `Jump to quiz · ${left} left`
    : 'Keep reading';

  const press = () => {
    const el = page.current!;
    if (ready) {
      const wrong = [0, 1].filter((i) => !answers[i]);
      const party = celebration(p.perDay.keys(), p.today); // worked out before this read is added
      store.record({ id: newId(), type: 'read', slug: topic.slug, at: Date.now(), seconds, wrong, right: [0, 1].filter((i) => answers[i]) });
      setFinished({ party });
    } else if (label === 'Keep reading') {
      el.scrollBy({ top: el.clientHeight * 0.85, behavior: 'smooth' });
    } else if (left) {
      el.querySelector(`[data-q="${[0, 1].find((i) => answers[i] === undefined)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (!scroll.reached) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  };

  const tapAbbr = (e: React.MouseEvent) => {
    const key = (e.target as HTMLElement).closest<HTMLElement>('.abbr')?.dataset.k;
    if (key) setSheet({ type: 'abbr', key });
  };

  return (
    <section className="screen">
      <div className="top">
        <button className="icon" aria-label="Close article" onClick={nav.close}>{I.x}</button>
        <div className="progress" role="progressbar" aria-label="How far you have read" aria-valuenow={Math.round(scroll.pct)}><i style={{ width: `${scroll.pct}%` }} /></div>
        {biz
          ? <span className="icon" aria-hidden="true" style={{ visibility: 'hidden' }} />
          : <button className="icon" aria-label="Show route" onClick={() => setSheet({ type: 'route' })}>{I.progress}</button>}
      </div>

      <article className="content" ref={page} onScroll={measure} onClick={tapAbbr}>
        <h1>{article.title}</h1>
        <p className="lead" dangerouslySetInnerHTML={{ __html: lead }} />
        {article.card && (
          <dl className="glance" aria-label="At a glance">
            <div><dt>Sector</dt><dd>{article.card.sector}</dd></div>
            {article.card.country && <div><dt>Home</dt><dd>{article.card.country}</dd></div>}
            <div><dt>What it does</dt><dd>{article.card.does}</dd></div>
            {article.card.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )}
        <div dangerouslySetInnerHTML={{ __html: before }} />
        <Question data={article.blocks[0].data} label="Predict first" retry />
        <div dangerouslySetInnerHTML={{ __html: after }} />
        <h2>Test yourself</h2>
        {article.quiz.map((q, i) => (
          <Question key={i} id={i} data={q} label={`Question ${i + 1} of 2`} onAnswer={(ok) => setAnswers((a) => ({ ...a, [i]: ok }))} />
        ))}
        <details>
          <summary>Words to know</summary>
          {article.glossary.map((g) => <p key={g.term}><b>{g.term}:</b> {g.def}</p>)}
        </details>
        {biz && <p className="disc" role="note"><b>Education only.</b> {NOTICE_SHORT}</p>}
        <details open={biz}>
          <summary>{biz ? 'Check the sources' : 'Go deeper'}</summary>
          {article.sources.filter((s) => /^https?:\/\//.test(s.url)).map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
          ))}
        </details>
        <button className="link small" onClick={() => setSheet({ type: 'report' })}>Report an error</button>
        <p className="note" style={{ marginTop: 14 }}>{article.teaser}</p>
      </article>

      <div className="foot">
        <button className={`btn ${ready ? 'primary pop' : 'waiting'}`} onClick={press}>
          {label}
          {!ready && <i style={{ width: `${scroll.pct}%` }} />}
        </button>
      </div>

      {sheet?.type === 'route' && <Route content={content} nav={nav} topic={topic} read={p.read} onClose={() => setSheet(null)} />}
      {sheet?.type === 'abbr' && (
        <Sheet label={`What ${sheet.key} stands for`} onClose={() => setSheet(null)}>
          <p className="small">{sheet.key} stands for</p>
          <h2>{content.abbr[sheet.key][0]}</h2>
          <p style={{ margin: '12px 0 18px', lineHeight: 1.5 }}>{content.abbr[sheet.key][1]}</p>
          <button className="btn primary" onClick={() => setSheet(null)}>Back to reading</button>
        </Sheet>
      )}
      {sheet?.type === 'notice' && (
        <Sheet label="Before you read" onClose={() => setSheet(null)}>
          <h2>Education only</h2>
          <p style={{ margin: '10px 0 18px', lineHeight: 1.5 }}>{NOTICE_TEXT}</p>
          <button className="btn primary" onClick={() => { localStorage.setItem(NOTICE_KEY, NOTICE_VERSION); setSheet(null); }}>I understand</button>
        </Sheet>
      )}
      {sheet?.type === 'report' && <Report slug={topic.slug} onClose={() => setSheet(null)} />}
      {finished && <Finished content={content} state={state} nav={nav} article={article} party={finished.party} />}
    </section>
  );
}

function Route({ content, nav, topic, read, onClose }: Pick<Props, 'content' | 'nav'> & { topic: Topic; read: Set<string>; onClose: () => void }) {
  const line = content.topics.filter((t) => t.track === topic.track);
  const i = line.findIndex((t) => t.slug === topic.slug);
  const missed = skippedStops(content.topics, topic, read);
  const stop = (t: Topic, cls: string, mark: React.ReactNode, note: string) => (
    <li key={t.slug} className={cls}><span className="dot">{mark}</span><span><b>{t.title}</b><span className="small">{note}</span></span></li>
  );
  return (
    <Sheet label="Your route" onClose={onClose}>
      <p className="small">{content.tracks.find((t) => t.id === topic.track)!.name} · stop {i + 1} of {line.length}</p>
      <h2>Start from here?</h2>
      <ul className="route">
        {line.slice(Math.max(0, i - 2), i).map((t) => (read.has(t.slug) ? stop(t, 'done', '✓', 'You’ve read this') : stop(t, 'miss', t.order, 'You skipped this one')))}
        {stop(topic, 'here', topic.order, 'You are here')}
        {line.slice(i + 1, i + 3).map((t) => stop(t, 'soon', t.order, 'Coming next'))}
      </ul>
      {missed.length > 0 ? (
        <>
          <p className="note" style={{ marginBottom: 14 }}>{missed.length === 1 ? 'One earlier stop makes' : 'Two earlier stops make'} this one much easier.</p>
          <button className="btn primary" onClick={() => nav.go(`read/${missed[0].slug}`, 'article', true)}>Read the earlier stop first</button>
          <button className="text" onClick={onClose}>Start from here anyway</button>
        </>
      ) : (
        <button className="btn primary" onClick={onClose}>Start from here</button>
      )}
    </Sheet>
  );
}

function Report({ slug, onClose }: { slug: string; onClose: () => void }) {
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await post('/api/report', { slug, note });
      setSent(true);
    } catch (error) {
      setMessage((error as Error).message);
    }
  };
  return (
    <Sheet label="Report an error" onClose={onClose}>
      <h2>{sent ? 'Thank you' : 'What looks wrong?'}</h2>
      {sent ? (
        <>
          <p style={{ margin: '12px 0 18px' }}>Your note is saved with this article.</p>
          <button className="btn primary" onClick={onClose}>Back to reading</button>
        </>
      ) : (
        <form onSubmit={send} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
          <label className="field">Your note<textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} required /></label>
          {message && <p className="error" role="alert">{message}</p>}
          <button className="btn primary" type="submit">Send</button>
        </form>
      )}
    </Sheet>
  );
}

const CONFETTI = ['#FFC53D', '#2BD49A', '#FBF5E9', '#FF8A8A'];

function Finished({ content, state, nav, article, party }: Pick<Props, 'content' | 'state' | 'nav'> & { article: Article; party: number }) {
  const read = new Set(state.reads.map((r) => r.slug)).add(article.slug);
  // carry on along the line just read, if it has more
  const day = localDay(Date.now(), state.user.timezone);
  const here = sideOf(content.tracks.find((t) => t.id === article.track));
  // the nudge stays on the side being read, so a Business read is followed by another Business one
  const next = nextUnread(content.topics, article.track, read) ?? todaysPick(content.topics, content.tracks, day, read, here);
  const bizHere = here === 'biz';
  const nextArticle = content.articles[next.slug];
  const nextTrack = content.tracks.find((t) => t.id === next.track)!;
  return (
    <div className="win" role="dialog" aria-modal="true" aria-label="Article finished">
      <div className="mid">
        {bizHere ? <Agent /> : <Chip />}
        <p style={{ marginTop: 10, fontWeight: 700 }}>You can now explain</p>
        <h2>{article.explain}</h2>
        {party > 0 && <p className="party">{party} day streak!</p>}
      </div>
      <button className="more" onClick={() => nav.go(`read/${next.slug}`, 'article', true)}>
        <span className={`thumb${nextTrack.mode === 'biz' ? ' biz' : ''}`}>{nextTrack.mode === 'biz' ? <Agent /> : <Chip />}</span>
        <span className="txt">
          <b>Another one?</b>
          <small>{nextTrack.name} · {nextArticle.minutes} min</small>
          <span>{nextArticle.hook}</span>
        </span>
        {I.arrow}
      </button>
      <button className="text" autoFocus onClick={() => nav.go('home', 'article', true)}>Done for today</button>
      {party > 0 && Array.from({ length: 28 }, (_, i) => (
        <i key={i} className="bit" style={{ left: `${(i * 37) % 100}%`, background: CONFETTI[i % 4], animationDelay: `${(i % 7) / 10}s` }} />
      ))}
    </div>
  );
}
