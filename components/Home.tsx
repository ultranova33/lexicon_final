'use client';
import { useEffect, useState } from 'react';
import { addDays, weekStart } from '@/lib/day';
import { effectiveMode, hasBiz, INTRO_KEY, onSide, NOTICE_KEY, NOTICE_TEXT, NOTICE_VERSION, visibleTracks } from '@/lib/modes';
import { dailyByte, revisionSize, todaysPick } from '@/lib/picks';
import { Agent, Chip, I, TicketArt } from './art';
import { memory } from './nav';
import { daySide, ModeSwitch, Page, Sheet, useProgress, type Props } from './shared';

export default function Home({ content, state, store, nav, onProfile }: Props & { onProfile: () => void }) {
  const p = useProgress(state);
  const mode = effectiveMode(state.user.mode, content.tracks);
  const done = p.perDay.has(p.today);
  const pick = todaysPick(content.topics, content.tracks, p.today, p.read, mode);
  const article = content.articles[pick.slug];
  const track = content.tracks.find((t) => t.id === pick.track)!;
  const biz = mode === 'biz';
  const [intro, setIntro] = useState(() => biz && localStorage.getItem(INTRO_KEY) !== '1');
  // the intro belongs to the first visit to Business, whichever way it was reached
  const seen = () => { localStorage.setItem(INTRO_KEY, '1'); localStorage.setItem(NOTICE_KEY, NOTICE_VERSION); setIntro(false); };
  const shown = new Set(visibleTracks(content.tracks, mode).map((t) => t.id));
  const byte = dailyByte(content.topics.filter((t) => shown.has(t.track)), p.today, pick.slug);
  const monday = weekStart(p.today);
  const calendar = () => { memory.progress.view = 'calendar'; delete memory.scroll.progress; nav.go('progress'); };
  // existing readers hear about Business on their next five visits, once per visit
  const [nudge, setNudge] = useState(false);
  useEffect(() => {
    if (biz || !hasBiz(content.tracks) || sessionStorage.getItem('lx.nb') === 'off') return;
    if (!sessionStorage.getItem('lx.nb')) {
      const seen = Number(localStorage.getItem('lx.newbiz') ?? 0);
      if (seen >= 5) { sessionStorage.setItem('lx.nb', 'off'); return; }
      localStorage.setItem('lx.newbiz', String(seen + 1));
      sessionStorage.setItem('lx.nb', 'on');
    }
    setNudge(true);
  }, [biz, content.tracks]);
  const closeNudge = (forever: boolean) => {
    sessionStorage.setItem('lx.nb', 'off');
    if (forever) localStorage.setItem('lx.newbiz', '5');
    setNudge(false);
  };
  const read = () => nav.go(`read/${pick.slug}`, 'home');
  const canAsk = typeof Notification !== 'undefined' && Notification.permission === 'default';

  return (
    <Page name="home" className={`home${biz ? ' mind' : ''}`}>
      <header className="row">
        <span className="logo">lexicon<small>- for {biz ? 'business' : 'tech'}</small></span>
        <span className="row">
          <button className="streak" aria-label={`${p.streak.streak} day streak`} onClick={calendar}>★ {p.streak.streak}</button>
          <button className="icon me" aria-label="Your profile and settings" onClick={onProfile}>{state.user.username[0].toUpperCase()}</button>
        </span>
      </header>
      {!store.online && <span className="offline" role="status">Offline. Your reading is saved on this device.</span>}

      <ModeSwitch content={content} state={state} store={store} />
      {nudge && !biz && (
        <div className="newbiz card" role="region" aria-label="New: Business">
          <Agent />
          <div>
            <b>New: Mind Your Business</b>
            <p>Short fact sheets on the companies behind your world. Same streak.</p>
            <span className="row">
              <button className="btn primary" onClick={() => { closeNudge(true); void store.savePrefs({ mode: 'biz' }).catch(() => {}); }}>Take a look</button>
              <button className="text" onClick={() => closeNudge(false)}>Not now</button>
            </span>
          </div>
        </div>
      )}
      <div className="myb">
        {biz
          ? <h1>mind <em>your</em> business</h1>
          : <h1>how <em>tech</em> works</h1>}
        <p>{biz ? 'The companies behind every part of your modern lives' : 'The lifeline of the modern world, explained'}</p>
      </div>

      <button className="card byte" onClick={() => nav.go(`read/${byte.slug}`, 'byte')}>
        <span style={{ flex: 1 }}><span className="small">Daily byte</span><b>{content.articles[byte.slug].byte}</b></span>{I.right}
      </button>

      <button className="card week" aria-label="This week. Open your calendar." onClick={calendar}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, i) => {
          const day = addDays(monday, i);
          const cls = daySide(p.perDay.get(day), content) || (p.streak.frozen.has(day) ? 'ice' : '');
          return <span key={day}>{letter}<i className={`${cls}${day === p.today ? ' today' : ''}`}>{Number(day.slice(8))}</i></span>;
        })}
      </button>

      {done && (
        <div className="again">
          <p className="small">You&apos;re done for today. {p.streak.streak} day streak.</p>
          <h2>Another one?</h2>
        </div>
      )}
      <div className="card ticket">
        <button className={`band${biz ? ' biz' : ''}`} aria-label={`Read: ${article.title}`} onClick={read}><TicketArt />{biz ? <Agent /> : <Chip />}</button>
        <div className="pad">
          {biz && article.card
            ? <p className="tags"><span>{article.card.sector}</span>{article.card.country && <span>{article.card.country}</span>}<span>{article.minutes} min</span></p>
            : <p className="meta" style={{ '--c': track.color } as React.CSSProperties}><i className="dotc" />{track.name} · {article.minutes} min</p>}
          <h2 className="hook">{biz && article.card?.name ? withName(article.hook, article.card.name) : article.hook}</h2>
          {biz && article.card && <p className="does">{article.card.does}</p>}
          <button className="btn primary" onClick={read}>Start reading {I.arrow}</button>
          {!done && <button className="text" onClick={() => nav.go('explore')}>Pick something else</button>}
        </div>
      </div>
      {done && <button className="btn" onClick={() => nav.go('revise')}>Revise {revisionSize(new Set(onSide(content, [...p.read], mode)))} questions</button>}
      {done && canAsk && <button className="text" onClick={onProfile}>Remind me tomorrow</button>}
      {intro && (
        <Sheet label="Mind your business" onClose={seen}>
          <div className="mybintro">
            <Agent />
            <h2>mind <em>your</em> business</h2>
            <p>A fact sheet on the companies that run the modern world, one short read a day. Know who makes your chips, moves your money and owns what.</p>
            <ul>
              <li><b>Money basics.</b> Shares, indices and how markets work.</li>
              <li><b>Finance infrastructure.</b> Visa, UPI and the rails behind every payment.</li>
              <li><b>Global and Indian giants.</b> Software, chips, banks, defence, energy, cars, health and more, added in phases.</li>
            </ul>
            <p className="small">Key points, full forms explained, and sources to check for yourself. {NOTICE_TEXT}</p>
            <button className="btn primary" onClick={seen}>Show me</button>
          </div>
        </Sheet>
      )}
    </Page>
  );
}

/** The company's name, highlighted where it appears in the hook. */
function withName(hook: string, name: string) {
  const at = hook.indexOf(name);
  if (at < 0) return <><mark className="co">{name}</mark>: {hook}</>;
  return <>{hook.slice(0, at)}<mark className="co">{name}</mark>{hook.slice(at + name.length)}</>;
}
