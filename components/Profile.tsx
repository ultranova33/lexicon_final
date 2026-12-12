'use client';
import { useEffect, useState } from 'react';
import { hasBiz, MODE_LABELS, NOTICE_TEXT, onSide } from '@/lib/modes';
import { SLOTS } from '@/lib/rules';
import type { Reminders } from '@/lib/types';
import { disablePush, enablePush, isInstalled, pushStatus, savedTheme, sendTestPush, setTheme, type PushStatus, type Theme } from './device';
import Install from './Install';
import { Sheet, useProgress, type Props } from './shared';
import { post } from './store';

const SLOT_NAMES = { morning: 'Morning', evening: 'Evening', night: 'Night' };

export default function Profile({ content, state, store, onClose }: Pick<Props, 'content' | 'state' | 'store'> & { onClose: () => void }) {
  const p = useProgress(state);
  const [theme, choose] = useState<Theme>(savedTheme);
  const [push, setPush] = useState<PushStatus | null>(null);
  const [reminders, setReminders] = useState<Reminders>(state.user.reminders);
  const [message, setMessage] = useState('');
  const [passwords, setPasswords] = useState({ current: '', next: '' });
  const [passwordNote, setPasswordNote] = useState('');

  useEffect(() => { pushStatus().then(setPush).catch(() => setPush('unsupported')); }, []);

  const attempt = async (run: () => Promise<unknown>, done = '') => {
    setMessage('');
    try { await run(); setMessage(done); } catch (e) { setMessage((e as Error).message); }
  };
  const change = (next: Reminders) => {
    setReminders(next);
    void attempt(() => store.savePrefs({ reminders: next }), 'Saved.');
  };
  const toggle = () =>
    attempt(async () => {
      if (push === 'on') await disablePush();
      else if (state.pushKey) await enablePush(state.pushKey);
      else throw new Error('Reminders are not set up on this server yet.');
      setPush(await pushStatus());
    });
  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await post('/api/password', passwords);
      setPasswords({ current: '', next: '' });
      setPasswordNote('Password changed.');
    } catch (error) {
      setPasswordNote((error as Error).message);
    }
  };

  return (
    <Sheet label="Your settings" onClose={onClose}>
      <h2>Settings</h2>
      <p className="small">Signed in as {state.user.username}</p>

      <Stats content={content} state={state} />

      <div className="row line" style={{ marginTop: 10 }}>
        <span>Theme</span>
        <span className="seg">
          {(['system', 'light', 'dark'] as const).map((t) => (
            <button key={t} className={theme === t ? 'on' : ''} aria-pressed={theme === t} onClick={() => { setTheme(t); choose(t); }}>
              {t === 'system' ? 'Auto' : t === 'light' ? 'Light' : 'Dark'}
            </button>
          ))}
        </span>
      </div>
      <div className="row line">
        <span>Streak freeze</span>
        <span className="small">{p.streak.freezeUsedOn ? 'Used this week' : '1 ready this week'}</span>
      </div>

      {hasBiz(content.tracks) && (
        <div className="line" style={{ paddingTop: 14 }}>
          <p>What you read</p>
          <div className="seg modes" role="group" aria-label="What to read" style={{ marginTop: 8 }}>
            {MODE_LABELS.map(([m, label]) => (
              <button key={m} className={state.user.mode === m ? 'on' : ''} aria-pressed={state.user.mode === m} onClick={() => void attempt(() => store.savePrefs({ mode: m }))}>{label}</button>
            ))}
          </div>
          <p className="small" style={{ margin: '8px 0 0' }}>{NOTICE_TEXT}</p>
        </div>
      )}

      <div className="line" style={{ paddingTop: 14 }}>
        <p>Reminders</p>
        <p className="small" style={{ margin: '4px 0 10px' }}>At most three a day. They stop once you have read.</p>
        {push === 'install-first' && <p className="note">On iPhone, add Lexicon to your home screen first, then open it from there.</p>}
        {push === 'unsupported' && <p className="note">This browser cannot send reminders.</p>}
        {push === 'blocked' && <p className="note">Notifications are blocked. Allow them in your browser settings.</p>}
        {(push === 'on' || push === 'off') && (
          <button className={`btn ${push === 'off' ? 'primary' : ''}`} onClick={toggle}>{push === 'on' ? 'Turn off on this device' : 'Turn on reminders'}</button>
        )}
        {push === 'on' && (
          <button className="link" onClick={() => attempt(sendTestPush, 'Sent. It should arrive within a few seconds.')}>Send a test reminder</button>
        )}
        {message && <p className="small" role="status">{message}</p>}
        {SLOTS.map((slot) => (
          <div className="row" key={slot}>
            <label className="switch">
              <input type="checkbox" checked={reminders[slot].on} onChange={(e) => change({ ...reminders, [slot]: { ...reminders[slot], on: e.target.checked } })} />
              {SLOT_NAMES[slot]}
            </label>
            <input className="time" type="time" value={reminders[slot].time} aria-label={`${SLOT_NAMES[slot]} reminder time`} disabled={!reminders[slot].on}
              onChange={(e) => e.target.value && change({ ...reminders, [slot]: { ...reminders[slot], time: e.target.value } })} />
          </div>
        ))}
      </div>

      {!isInstalled() && (
        <details>
          <summary>Add to your home screen</summary>
          <div style={{ marginTop: 10 }}><Install /></div>
        </details>
      )}

      <details>
        <summary>Change password</summary>
        <form onSubmit={changePassword} style={{ display: 'grid', gap: 10, marginTop: 10 }}>
          <label className="field">Current password<input type="password" autoComplete="current-password" required value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} /></label>
          <label className="field">New password<input type="password" autoComplete="new-password" required minLength={8} value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} /></label>
          {passwordNote && <p className="small" role="status">{passwordNote}</p>}
          <button className="btn" type="submit">Change password</button>
        </form>
      </details>

      <button className="text" onClick={() => attempt(store.logout)}>
        Log out{store.pending > 0 ? ' (unsent reads stay on this device)' : ''}
      </button>
    </Sheet>
  );
}

/** Lifetime reading: total read, and how much of everything in Lexicon has been read, by side. */
function Stats({ content, state }: Pick<Props, 'content' | 'state'>) {
  const slugs = [...new Set(state.reads.map((r) => r.slug))].filter((s) => content.articles[s]);
  const rows = [
    { label: 'Tech', read: onSide(content, slugs, 'tech').length, of: onSide(content, content.topics.map((t) => t.slug), 'tech').length },
    ...(hasBiz(content.tracks) ? [{ label: 'Business', read: onSide(content, slugs, 'biz').length, of: onSide(content, content.topics.map((t) => t.slug), 'biz').length }] : []),
  ];
  const all = rows.reduce((n, r) => n + r.of, 0);
  return (
    <div className="stat line" style={{ paddingTop: 14 }}>
      <p>Your reading</p>
      <div className="row" style={{ alignItems: 'baseline', margin: '6px 0 10px' }}>
        <span><b className="big">{slugs.length}</b> <span className="small">articles read in all</span></span>
        <span className="small">{all ? Math.round((slugs.length / all) * 100) : 0}% of {all}</span>
      </div>
      {rows.map((r) => (
        <div key={r.label} className="bar">
          <span className="small">{r.label}</span>
          <span className="progress"><i style={{ width: `${r.of ? Math.max(2, (r.read / r.of) * 100) : 0}%` }} /></span>
          <span className="small">{r.read} of {r.of}</span>
        </div>
      ))}
    </div>
  );
}
