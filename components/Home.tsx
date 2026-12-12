'use client';
import { addDays, weekStart } from '@/lib/day';
import { effectiveMode, sidesToday, visibleTracks } from '@/lib/modes';
import { dailyByte, revisionSize, todaysPick } from '@/lib/picks';
import { Agent, Chip, I, TicketArt } from './art';
import { memory } from './nav';
import { ModeSwitch, Page, useProgress, type Props } from './shared';

export default function Home({ content, state, store, nav, onProfile }: Props & { onProfile: () => void }) {
  const p = useProgress(state);
  const mode = effectiveMode(state.user.mode, content.tracks);
  const sides = sidesToday(mode, p.today);
  const done = p.perDay.has(p.today);
  // with Both, after today's read the card offers the other side
  const pick = todaysPick(content.topics, content.tracks, p.today, p.read, done && sides[1] ? sides[1] : sides[0]);
  const article = content.articles[pick.slug];
  const track = content.tracks.find((t) => t.id === pick.track)!;
  const biz = track.mode === 'biz';
  const shown = new Set(visibleTracks(content.tracks, mode).map((t) => t.id));
  const byte = dailyByte(content.topics.filter((t) => shown.has(t.track)), p.today, pick.slug);
  const monday = weekStart(p.today);
  const calendar = () => { memory.progress.view = 'calendar'; delete memory.scroll.progress; nav.go('progress'); };
  const read = () => nav.go(`read/${pick.slug}`, 'home');
  const canAsk = typeof Notification !== 'undefined' && Notification.permission === 'default';

  return (
    <Page name="home" className="home">
      <header className="row">
        <span className="logo">lexicon</span>
        <span className="row">
          <button className="streak" aria-label={`${p.streak.streak} day streak`} onClick={calendar}>★ {p.streak.streak}</button>
          <button className="icon me" aria-label="Your profile and settings" onClick={onProfile}>{state.user.username[0].toUpperCase()}</button>
        </span>
      </header>
      {!store.online && <span className="offline" role="status">Offline. Your reading is saved on this device.</span>}

      <ModeSwitch content={content} state={state} store={store} />

      <button className="card byte" onClick={() => nav.go(`read/${byte.slug}`, 'byte')}>
        <span style={{ flex: 1 }}><span className="small">Daily byte</span><b>{content.articles[byte.slug].byte}</b></span>{I.right}
      </button>

      <button className="card week" aria-label="This week. Open your calendar." onClick={calendar}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, i) => {
          const day = addDays(monday, i);
          const cls = p.perDay.has(day) ? 'on' : p.streak.frozen.has(day) ? 'ice' : '';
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
          <p className="meta" style={{ '--c': track.color } as React.CSSProperties}><i className="dotc" />{track.name} · {article.minutes} min</p>
          <h2 className="hook">{article.hook}</h2>
          <button className="btn primary" onClick={read}>Start reading {I.arrow}</button>
          {!done && <button className="text" onClick={() => nav.go('explore')}>Pick something else</button>}
        </div>
      </div>
      {done && <button className="btn" onClick={() => nav.go('revise')}>Revise {revisionSize(p.read)} questions</button>}
      {done && canAsk && <button className="text" onClick={onProfile}>Remind me tomorrow</button>}
    </Page>
  );
}
