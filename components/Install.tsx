'use client';
// How to put Lexicon on the home screen. Android and desktop can offer a button; iPhone only has the Share menu.
import { isIos, useInstall } from './device';

export function IosSteps() {
  return (
    <ol className="steps">
      <li>Open Lexicon in Safari.</li>
      <li>Tap the Share button, the square with an arrow pointing up. On some iPhones it is inside the ••• menu.</li>
      <li>Scroll down and tap Add to Home Screen, then Add.</li>
      <li>Open Lexicon from your home screen and log in there once.</li>
    </ol>
  );
}

export default function Install() {
  const install = useInstall();
  if (isIos()) return <IosSteps />;
  return (
    <>
      <p className="small">Android and laptop</p>
      {install
        ? <button type="button" className="btn" style={{ margin: '8px 0' }} onClick={install}>Install Lexicon</button>
        : <p className="small" style={{ margin: '4px 0 8px' }}>Open your browser menu and choose Install app or Add to Home screen.</p>}
      <p className="small">iPhone and iPad</p>
      <IosSteps />
    </>
  );
}
