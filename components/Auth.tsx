'use client';
import { useState } from 'react';
import type { Content } from '@/lib/types';
import { Chip } from './art';
import { isInstalled, isIos } from './device';
import { deviceTimeZone, post } from './store';

type Mode = 'login' | 'signup' | 'recover';

export default function Auth({ content, onDone }: { content: Content; onDone: () => void }) {
  const [mode, setMode] = useState<Mode>('signup');
  // on iPhone the installed app keeps its own login, so install comes before signup
  const [installFirst, setInstallFirst] = useState(() => isIos() && !isInstalled());
  const [form, setForm] = useState({ username: '', password: '', code: '', track: content.tracks[0].id });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [recovery, setRecovery] = useState('');

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [key]: e.target.value });
  const swap = (next: Mode) => { setMode(next); setError(''); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await post<{ recoveryCode?: string }>(`/api/${mode}`, { ...form, timezone: deviceTimeZone() });
      if (data.recoveryCode) setRecovery(data.recoveryCode);
      else onDone();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  let body: React.ReactNode;
  if (recovery) {
    body = (
      <>
        <h1 className="title">Save this code</h1>
        <p>There is no email on your account. If you forget your password, this code is the only way back in. It is shown once.</p>
        <p className="code">{recovery}</p>
        <button className="btn primary" onClick={onDone}>I saved it</button>
      </>
    );
  } else if (installFirst) {
    body = (
      <>
        <h1 className="title">Put Lexicon on your home screen</h1>
        <ol className="steps">
          <li>Open this page in Safari.</li>
          <li>Tap the Share button.</li>
          <li>Choose Add to Home Screen, then Add.</li>
          <li>Open Lexicon from your home screen and sign up there.</li>
        </ol>
        <button className="link" onClick={() => setInstallFirst(false)}>Continue in the browser instead</button>
      </>
    );
  } else {
    body = (
      <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
        <h1 className="title">{mode === 'signup' ? 'Make your account' : mode === 'login' ? 'Welcome back' : 'Reset your password'}</h1>
        {mode === 'signup' && <p>One short tech read a day. No email needed.</p>}
        <label className="field">Username
          <input value={form.username} onChange={set('username')} autoComplete="username" autoCapitalize="none" spellCheck={false} required minLength={3} maxLength={20} />
        </label>
        {mode === 'recover' && (
          <label className="field">Recovery code<input value={form.code} onChange={set('code')} autoCapitalize="characters" required /></label>
        )}
        <label className="field">{mode === 'recover' ? 'New password' : 'Password'}
          <input type="password" value={form.password} onChange={set('password')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength={8} />
        </label>
        {mode === 'signup' && (
          <label className="field">Start with
            <select value={form.track} onChange={set('track')}>{content.tracks.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
          </label>
        )}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn primary" type="submit" disabled={busy}>
          {busy ? 'One moment' : mode === 'signup' ? 'Create account' : mode === 'login' ? 'Log in' : 'Set new password'}
        </button>
        <button type="button" className="link" onClick={() => swap(mode === 'signup' ? 'login' : 'signup')}>
          {mode === 'signup' ? 'I already have an account' : 'Make a new account'}
        </button>
        {mode === 'login' && <button type="button" className="link" onClick={() => swap('recover')}>Forgot your password?</button>}
      </form>
    );
  }

  return (
    <section className="screen">
      <div className="content">
        <div className="auth">
          <Chip />
          <span className="logo">lexicon</span>
          {body}
        </div>
      </div>
    </section>
  );
}
