'use client';
import { addDays, weekStart } from '@/lib/day';
import { dailyByte, revisionSize, todaysPick } from '@/lib/picks';
import { Chip, I, TicketArt } from './art';
import { memory } from './nav';
import { Page, useProgress, type Props } from './shared';

export default function Home({ content, state, store, nav, onProfile }: Props & { onProfile: () => void }) {
  const p = useProgress(state);
  const pick = todaysPick(content.topics, content.tracks, p.today, p.read);
  const article = content.articles[pick.slug];
  const track = content.tracks.find((t) => t.id === pick.track)!;
  const byte = dailyByte(content.topics, p.today, pick.slug);
  const done = p.perDay.has(p.today);
  const monday = weekStart(p.today);
  const calendar = () => { memory.progress.view = 'calendar'; delete memory.scroll.progress; nav.go('progress'); };
  const canAsk = typeof Notification !== 'undefined' && Notification.permission === 'default';

  return (
    <Page name="home">
      <header className="row">
        <span className="logo">lexicon</span>
        <span className="row">
          <button className="streak" aria-label={`${p.streak.streak} day streak`} onClick={calendar}>★ {p.streak.streak}</button>
          <button className="icon me" aria-label="Your profile and settings" onClick={onProfile}>{state.user.username[0].toUpperCase()}</button>
        </span>
      </header>
      {!store.online && <span className="offline" role="status">Offline. Your reading is saved on this device.</span>}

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

      {done ? (
        <div className="card done-card">
          <Chip />
          <h2>You&apos;re done for today</h2>
          <p className="small">{p.streak.streak} day streak. See you tomorrow.</p>
          <button className="btn primary" onClick={() => nav.go('revise')}>Revise {revisionSize(p.read)} questions</button>
          {canAsk && <button className="btn" onClick={onProfile}>Remind me tomorrow</button>}
          <button className="text" onClick={() => nav.go(`read/${pick.slug}`, 'home')}>Read one more</button>
        </div>
      ) : (
        <div className="card ticket">
          <div className="band"><TicketArt /></div>
          <div className="pad">
            <p className="meta" style={{ '--c': track.color } as React.CSSProperties}><i className="dotc" />{track.name} · {article.minutes} min</p>
            <h2 className="hook">{article.hook}</h2>
            <button className="btn primary" onClick={() => nav.go(`read/${pick.slug}`, 'home')}>Start reading {I.arrow}</button>
            <button className="text" onClick={() => nav.go('explore')}>Pick something else</button>
          </div>
        </div>
      )}
    </Page>
  );
}
