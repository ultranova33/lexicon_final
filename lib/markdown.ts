// The small subset of markdown our articles use, plus tappable abbreviations.
import type { Content } from './types';

export const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** `seen` collects abbreviations already underlined, so each is marked on first use only. */
export function makeInline(abbr: Content['abbr'], seen: Set<string>) {
  const mark = (text: string) =>
    text.replace(/\b[A-Z][A-Za-z0-9]*[A-Z0-9]s?\b/g, (word) => {
      const key = Object.hasOwn(abbr, word) ? word : word.replace(/s$/, '');
      if (!Object.hasOwn(abbr, key) || seen.has(key)) return word;
      seen.add(key);
      return `<button type="button" class="abbr" data-k="${key}">${word}</button>`;
    });
  return (source: string) =>
    escapeHtml(source)
      .split(/(`[^`]+`)/)
      .map((part, i) => (i % 2 ? `<code>${part.slice(1, -1)}</code>` : mark(part).replace(/\*\*([^*]+)\*\*/g, '<b class="key">$1</b>').replace(/==/g, '\u0000')))
      .join('')
      .replace(/\u0000([^\u0000]+)\u0000/g, '<mark>$1</mark>');
}

/** Returns the article split around the predict question. */
export function renderBody(body: string, inline: (s: string) => string): [string, string] {
  const code: string[] = [];
  const prepared = body.replace(/```\n([\s\S]*?)```/g, (_, c: string) => {
    code.push(`<pre><code>${escapeHtml(c.trimEnd())}</code></pre>`);
    return `\n\n@@${code.length - 1}\n\n`;
  });
  const html = prepared.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean).map((p) => {
    if (p.startsWith('@@')) return code[Number(p.slice(2))];
    if (p === '{{predict}}') return p;
    if (p.startsWith('## ')) return `<h2>${inline(p.slice(3))}</h2>`;
    if (/^(\d+\.|-) /.test(p)) {
      const tag = p[0] === '-' ? 'ul' : 'ol';
      return `<${tag}>${p.split('\n').map((l) => `<li>${inline(l.replace(/^(\d+\.|-) /, ''))}</li>`).join('')}</${tag}>`;
    }
    return `<p>${inline(p)}</p>`;
  }).join('');
  const [before, after = ''] = html.split('{{predict}}');
  return [before, after];
}
