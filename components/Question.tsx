'use client';
import { useState } from 'react';
import type { Question as Q } from '@/lib/types';

/**
 * One multiple choice question. With `retry`, wrong picks can be tried again (the predict block);
 * otherwise the first pick is final and the right answer is shown.
 */
export default function Question({ data, label, retry, onAnswer, id }: {
  data: Q; label: string; retry?: boolean; id?: number; onAnswer?: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<number[]>([]);
  const finished = picked.includes(data.answer) || (!retry && picked.length > 0);
  const last = picked[picked.length - 1];
  const right = last === data.answer;

  const choose = (i: number) => {
    if (finished || picked.includes(i)) return;
    setPicked([...picked, i]);
    if (i === data.answer || !retry) onAnswer?.(i === data.answer);
  };

  return (
    <div className="card quiz" data-q={id}>
      <p className="small">{label}</p>
      <p className="q">{data.q}</p>
      {data.options.map((option, i) => {
        const state = picked.includes(i) ? (i === data.answer ? 'good' : 'bad') : finished && i === data.answer ? 'good' : '';
        return (
          <button key={i} className={`opt ${state}`} disabled={finished} onClick={() => choose(i)}>
            <kbd>{state === 'good' ? '✓' : state === 'bad' ? '✕' : 'ABC'[i]}</kbd>{option}
          </button>
        );
      })}
      <p className={`why ${right ? 'yes' : 'no'}`} aria-live="polite">
        {finished ? `${right ? 'Correct.' : 'Not quite.'} ${data.why}` : picked.length ? 'Not this one. Try again.' : ''}
      </p>
    </div>
  );
}
