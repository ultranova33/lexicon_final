// Prototype behaviour. Sample history lives here; the real app reads it from the database.
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s), phone = $('#phone');
const { tracks, topics } = window.LEX, ART = window.ARTICLES;
const T = Object.fromEntries(tracks.map(t => [t.id, t]));
const names = Object.fromEntries(tracks.map(t => [t.id, t.name]));
const bySlug = s => topics.find(t => t.slug === s);
const written = topics.filter(t => ART[t.slug]);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const { key, addDays, evaluate } = window.lexStreak;

const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
let dark = false, seen, history, justRead, mapTrack = 'ecommerce', progressView = 'map';

function reset() {
  seen = new Set(['osi-and-tcp-ip-models', 'ipv4-ipv6-and-subnetting', 'b2b-b2c-c2c-and-d2c', 'product-catalogues', 'er-diagrams-and-the-relational-model', 'primary-foreign-and-candidate-keys']);
  justRead = false;
  history = new Map(); // date -> number of articles
  for (let n = 1; n <= 200; n++) {
    let c = n <= 12 ? (n % 4 === 0 ? 2 : n % 3 === 0 ? 3 : 1) : [0, 1, 1, 2, 0, 1, 3, 1, 1, 1, 2][(n * 7) % 11];
    if (n === 5 || n === 13 || n === 14) c = 0; // sample misses
    if (c) history.set(key(addDays(TODAY, -n)), c);
  }
}
reset();
const status = () => evaluate(new Set(history.keys()), TODAY);

const icon = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  x: icon('<path d="M6 6l12 12M18 6L6 18"/>'), back: icon('<path d="M15 5l-7 7 7 7"/>'), right: icon('<path d="M9 5l7 7-7 7"/>'),
  arrow: icon('<path d="M4 12h15M13 6l6 6-6 6"/>'), search: icon('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>'),
  home: icon('<path d="M4 11l8-7 8 7v7a2 2 0 01-2 2h-3v-6H9v6H6a2 2 0 01-2-2z"/>'),
  explore: icon('<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'),
  progress: icon('<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H14a3.5 3.5 0 000-7h-4a3.5 3.5 0 010-7h5.5"/>'),
  dice: icon('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>'),
  ice: icon('<path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9"/>')
};

const face = (d, c) => `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`;
const pip = (x, y, rx, ry, turn, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${turn} ${x} ${y})"/>`;
const die = `<svg class="die" viewBox="0 0 48 50" aria-hidden="true">${face('M5.5 14.5L24 25V46L5.5 35.5z', '#E3E0F3')}${face('M42.5 14.5L24 25V46L42.5 35.5z', '#C6C2E6')}${face('M24 4L42.5 14.5 24 25 5.5 14.5z', '#FFFFFF')}
${pip(24, 14.5, 4.6, 2.9, 0, '#3D45E0')}${pip(11.5, 24.5, 2.3, 2.9, -28, '#1D1A33')}${pip(18, 36, 2.3, 2.9, -28, '#1D1A33')}${pip(37.5, 22.5, 2.2, 2.8, 28, '#1D1A33')}${pip(33.2, 30.5, 2.2, 2.8, 28, '#1D1A33')}${pip(29, 38.5, 2.2, 2.8, 28, '#1D1A33')}</svg>`;
const pins = [34, 50, 66].map(v => `<rect x="9" y="${v - 4}" width="16" height="8" rx="3"/><rect x="75" y="${v - 4}" width="16" height="8" rx="3"/><rect x="${v - 4}" y="9" width="8" height="16" rx="3"/><rect x="${v - 4}" y="75" width="8" height="16" rx="3"/>`).join('');
const chip = `<svg class="chip" viewBox="0 0 100 100" aria-hidden="true"><g fill="#FFC53D" stroke="#1D1A33" stroke-width="2.5">${pins}</g>
<rect x="20" y="20" width="60" height="60" rx="13" fill="#2BD49A" stroke="#1D1A33" stroke-width="3.5"/><rect x="28" y="28" width="44" height="44" rx="9" fill="#1D1A33"/>
<path d="M36 46q5-7 10 0M54 46q5-7 10 0" fill="none" stroke="#7DFFD0" stroke-width="3.5" stroke-linecap="round"/><path d="M42 55q8 11 16 0z" fill="#7DFFD0" stroke="#7DFFD0" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="35" cy="57" r="3" fill="#FF8A8A"/><circle cx="65" cy="57" r="3" fill="#FF8A8A"/></svg>`;
const art = `<svg class="art" viewBox="0 0 330 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#FBF5E9" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M-10 100H60L96 64H170L194 86H340"/><path d="M-10 52H40L74 18H340" opacity=".3"/></g><g fill="#FFC53D" stroke="#1D1A33" stroke-width="3"><circle cx="34" cy="100" r="8"/><circle cx="96" cy="64" r="8"/></g><circle cx="145" cy="64" r="8" fill="#FBF5E9" stroke="#1D1A33" stroke-width="3"/></svg>`;

/* ---------- shell with the bottom dock ---------- */
const PAGES = ['home', 'explore', 'progress'];
let lastPage = 0;
let here = () => home, back = () => home(); // here() snapshots the open page, back() returns to it

// chip row with arrows that show there is more to swipe to
const scroller = (inner, id = '') => `<div class="scroller"><button class="nudge left" aria-label="Scroll left" hidden>${I.back}</button><div class="chips" ${id ? `id="${id}"` : ''}>${inner}</div><button class="nudge right" aria-label="More topics" hidden>${I.right}</button></div>`;
function wireScroller() {
  const box = $('.scroller'), row = box.querySelector('.chips'), l = box.querySelector('.left'), r = box.querySelector('.right');
  const show = () => { l.hidden = row.scrollLeft < 8; r.hidden = row.scrollLeft + row.clientWidth > row.scrollWidth - 8; };
  l.onclick = () => row.scrollBy({ left: -180, behavior: 'smooth' });
  r.onclick = () => row.scrollBy({ left: 180, behavior: 'smooth' });
  row.onscroll = show; show();
}
function shell(page, inner) {
  const at = PAGES.indexOf(page);
  phone.innerHTML = `<section class="screen">${inner}
  <nav class="dock" aria-label="Main">
    <div class="tabs" style="--at:${lastPage}"><span class="glider"></span>${[['home', 'Home'], ['explore', 'Explore'], ['progress', 'Progress']].map(([p, l]) => `<button data-go="${p}" class="${p === page ? 'on' : ''}" ${p === page ? 'aria-current="page"' : ''}>${I[p]}${l}</button>`).join('')}</div>
    <button class="square" id="dice" aria-label="Surprise Me">${die}<span>Surprise<br>Me</span></button>
  </nav></section>`;
  const tabs = $('.tabs'); tabs.getBoundingClientRect(); tabs.style.setProperty('--at', at); lastPage = at;
  $$('[data-go]').forEach(b => b.onclick = () => ({ home, explore, progress })[b.dataset.go]());
  $('#dice').onclick = e => {
    e.currentTarget.classList.add('roll');
    const unread = written.filter(t => !seen.has(t.slug)), pool = unread.length ? unread : written;
    setTimeout(() => reader(pool[Math.random() * pool.length | 0]), 550);
  };
}

/* ---------- home ---------- */
function todaysPick() {
  return [bySlug('idempotency-in-payments'), ...written].find(t => !seen.has(t.slug)) || written[0];
}
function home() {
  here = () => home;
  const s = status(), t = todaysPick(), a = ART[t.slug];
  const byte = written.find(x => x.slug !== t.slug && !seen.has(x.slug)) || written[1];
  const monday = addDays(TODAY, -((TODAY.getDay() + 6) % 7));
  const week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => {
    const d = addDays(monday, i), k = key(d);
    return `<span>${l}<i class="${history.has(k) ? 'on' : s.frozen.has(k) ? 'ice' : ''} ${k === key(TODAY) ? 'today' : ''}">${d.getDate()}</i></span>`;
  }).join('');
  shell('home', `<div class="content stack">
    <header class="row"><span class="logo">lexicon</span><span class="row"><button class="streak" id="st" aria-label="${s.streak} day streak">★ ${s.streak}</button><button class="icon me" id="me" aria-label="Your profile">S</button></span></header>
    <button class="card byte" id="byte"><span><span class="small">Daily byte</span><b>${esc(ART[byte.slug].byte)}</b></span>${I.right}</button>
    <button class="card week" id="wk" aria-label="This week">${week}</button>
    <div class="card ticket"><div class="band">${art}${chip}</div><div class="pad">
      <p class="meta" style="--c:${T[t.track].color}"><i class="dotc"></i>${names[t.track]} · ${a.minutes} min</p>
      <h2 class="hook">${esc(a.hook)}</h2>
      <button class="btn primary" id="go">${justRead ? 'Read one more' : 'Start reading'} ${I.arrow}</button></div></div>
  </div>`);
  $('#me').onclick = profile;
  $('#st').onclick = $('#wk').onclick = () => { progressView = 'calendar'; progress(); };
  $('#go').onclick = () => reader(t);
  $('#byte').onclick = () => reader(byte);
}

/* ---------- explore ---------- */
const ASK = ['why is my query slow', 'charged twice for one order', 'how does a website name become an address', 'how does ChatGPT read words', 'site crashes during a sale', 'running out of memory'];
function explore(start = null, query = '') {
  let filter = typeof start === 'string' ? start : null;
  shell('explore', `<div class="content stack" style="gap:10px">
    <h1 class="title">Explore</h1>
    <label class="search">${I.search}<input id="q" type="search" placeholder="Try “charged twice”" aria-label="Search all articles" autocomplete="off"></label>
    <div id="full" aria-live="polite"></div>${scroller('', 'chips')}<div id="out" aria-live="polite"></div></div>`);
  const q = $('#q'), out = $('#out');
  const item = t => `<button class="item" data-a="${t.slug}" style="--c:${T[t.track].color}"><span class="num">${seen.has(t.slug) ? '✓' : t.order}</span><span style="flex:1"><b>${esc(t.title)}</b><span class="small">${names[t.track]} · ${['Beginner', 'Intermediate', 'Advanced'][t.level - 1]}${ART[t.slug] ? '' : ' · coming soon'}</span></span>${I.right}</button>`;
  function draw() {
    $('#chips').innerHTML = [{ id: '', name: 'All' }, ...tracks].map(t => `<button class="pill ${(filter || '') === t.id ? 'on' : ''}" data-f="${t.id}">${t.id ? `<i class="dotc" style="--c:${t.color}"></i>` : ''}${t.name}</button>`).join('');
    const v = q.value.trim();
    $('#full').innerHTML = (v ? lexAbbr(v) : []).map(k => `<div class="def"><b>${k}</b> <span>${esc(ABBR[k][0])}</span><p>${esc(ABBR[k][1])}</p></div>`).join('');
    if (v) {
      const hits = lexSearch(v, topics, names).filter(t => !filter || t.track === filter);
      out.innerHTML = hits.length ? hits.map(item).join('') : `<p class="small" style="margin:20px 0">Nothing for that yet. Try a simpler word${filter ? ' or tap All' : ''}.</p>`;
    } else if (filter) {
      let sub = '';
      out.innerHTML = topics.filter(t => t.track === filter).map(t => (t.sub !== sub ? `<p class="sub">${esc(sub = t.sub)}</p>` : '') + item(t)).join('');
    } else {
      out.innerHTML = `<p class="small">Try asking</p><div class="try">${ASK.map(s => `<button class="pill" data-s="${s}">${s}</button>`).join('')}</div>
      <div class="topics" style="margin-top:16px">${tracks.map(tr => {
        const all = topics.filter(t => t.track === tr.id), r = all.filter(t => seen.has(t.slug)).length;
        return `<button class="card topic" data-f="${tr.id}" style="--c:${tr.color}"><em></em><b>${tr.name}</b><span class="small">${r} of ${all.length} read</span><div class="mini"><i style="width:${r / all.length * 100}%"></i></div></button>`;
      }).join('')}</div>`;
    }
    $$('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f || null; draw(); });
    $$('[data-s]').forEach(b => b.onclick = () => { q.value = b.dataset.s; draw(); });
    $$('[data-a]').forEach(b => b.onclick = () => reader(bySlug(b.dataset.a)));
    wireScroller();
  }
  here = () => {
    const f = filter, v = q.value, y = $('.content').scrollTop;
    return () => { explore(f, v); $('.content').scrollTop = y; };
  };
  q.value = query; q.oninput = draw; draw();
}

/* ---------- progress: flow map and calendar ---------- */
function progress(month, pick) {
  shell('progress', `<div class="content stack" id="pc">
    <h1 class="title">Progress</h1>
    <div class="seg" role="tablist"><button data-v="map" class="${progressView === 'map' ? 'on' : ''}">Flow map</button><button data-v="calendar" class="${progressView === 'calendar' ? 'on' : ''}">Calendar</button></div>
    ${progressView === 'map' ? flowMap() : calendar(month || new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), pick || TODAY)}
  </div>`);
  $$('[data-v]').forEach(b => b.onclick = () => { progressView = b.dataset.v; progress(); });
  here = () => {
    const y = $('#pc').scrollTop;
    return () => { progress(month, pick); $('#pc').scrollTop = y; };
  };
  if (progressView === 'map') {
    $$('[data-m]').forEach(b => b.onclick = () => { mapTrack = b.dataset.m; progress(); });
    $$('[data-a]').forEach(b => b.onclick = () => reader(bySlug(b.dataset.a)));
    const on = $('.pill.on'); on.parentElement.scrollLeft = on.offsetLeft - 20;
    $$('[data-sec]').forEach(b => b.onclick = () => keepScroll(() => { const id = b.dataset.sec; unfolded.has(id) ? unfolded.delete(id) : unfolded.add(id); progress(); }));
    // open where the reader is up to
    const up = $('.node.next');
    if (up) $('#pc').scrollTop += up.getBoundingClientRect().top - $('#pc').getBoundingClientRect().top - $('#pc').clientHeight / 2;
    wireScroller();
  } else {
    const m = month || new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), p = pick || TODAY;
    $('#year').scrollLeft = 999;
    $('#pm').onclick = () => keepScroll(() => progress(new Date(m.getFullYear(), m.getMonth() - 1, 1), p));
    $('#nm').onclick = () => { const n = new Date(m.getFullYear(), m.getMonth() + 1, 1); if (n <= TODAY) keepScroll(() => progress(n, p)); };
    $$('[data-d]').forEach(b => b.onclick = () => keepScroll(() => progress(m, new Date(m.getFullYear(), m.getMonth(), +b.dataset.d))));
  }
}
function keepScroll(draw) { const y = $('#pc').scrollTop; draw(); $('#pc').scrollTop = y; }

const unfolded = new Set(); // finished sections the reader chose to open again
function flowMap() {
  const tr = T[mapTrack], line = topics.filter(t => t.track === mapTrack);
  const done = line.filter(t => seen.has(t.slug)).length, next = line.find(t => !seen.has(t.slug));
  const W = 316, X = [52, 104, 264, 212], HEAD = 52, ROW = 72; // x positions make the S bend
  let y = 0, rows = '';
  const stops = [];
  [...new Set(line.map(t => t.sub))].forEach(sub => {
    const nodes = line.filter(t => t.sub === sub), read = nodes.filter(t => seen.has(t.slug)).length;
    const full = read === nodes.length, id = `${mapTrack}|${sub}`, folded = full && !unfolded.has(id);
    const label = `<b>${esc(sub)}</b><span>${read} of ${nodes.length}${full ? (folded ? ' · show' : ' · hide') : ''}</span>`;
    rows += `<div class="sec" style="top:${y}px">${full ? `<button class="done" data-sec="${esc(id)}" aria-expanded="${!folded}">✓ ${label}</button>` : `<div>${label}</div>`}</div>`;
    y += HEAD;
    if (folded) return;
    nodes.forEach(t => {
      const x = X[(t.order - 1) % 4], right = x < W / 2, state = seen.has(t.slug) ? 'read' : t === next ? 'next' : '';
      stops.push({ x, y: y + ROW / 2, read: state === 'read' });
      rows += `<button class="node ${state} ${right ? '' : 'flip'}" data-a="${t.slug}" style="top:${y}px">
        <span class="stop" style="left:${x - 20}px">${state === 'read' ? '✓' : t.order}</span>
        <span class="label" style="${right ? `left:${x + 30}px;right:0` : `left:0;right:${W - x + 30}px`}"><b>${esc(t.title)}</b>${state ? `<small>${state === 'read' ? 'Read' : 'Up next'}</small>` : ''}</span></button>`;
      y += ROW;
    });
  });
  const wires = stops.slice(1).map((b, i) => {
    const a = stops[i], bend = b.y - a.y; // full-height controls keep the line between rows, clear of titles
    return `<path d="M${a.x} ${a.y}C${a.x} ${a.y + bend} ${b.x} ${b.y - bend} ${b.x} ${b.y}" class="${a.read && b.read ? 'lit' : ''}"/>`;
  }).join('');
  return `${scroller(tracks.map(t => `<button class="pill ${t.id === mapTrack ? 'on' : ''}" data-m="${t.id}"><i class="dotc" style="--c:${t.color}"></i>${t.name}</button>`).join(''))}
    <div class="summary" style="--c:${tr.color}"><div class="row"><b>${tr.name}</b><span class="small">${done} of ${line.length} read</span></div><div class="mini"><i style="width:${done / line.length * 100}%"></i></div></div>
    <div class="flow" style="--c:${tr.color};height:${y}px"><svg width="${W}" height="${y}" aria-hidden="true">${wires}</svg>${rows}</div>`;
}

function calendar(month, pick) {
  const s = status(), y = month.getFullYear(), m = month.getMonth(), len = new Date(y, m + 1, 0).getDate();
  const cls = d => { const c = history.get(key(d)); return c ? 'l' + Math.min(c, 3) : s.frozen.has(key(d)) ? 'ice' : ''; };
  let cells = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span>${d}</span>`).join('') + '<span></span>'.repeat((month.getDay() + 6) % 7);
  for (let d = 1; d <= len; d++) {
    const date = new Date(y, m, d);
    cells += `<button class="day ${cls(date)} ${+date === +pick ? 'sel' : ''}" data-d="${d}" ${date > TODAY ? 'disabled' : ''} aria-label="${date.toDateString()}">${d}</button>`;
  }
  const count = history.get(key(pick)) || 0;
  const titles = Array.from({ length: count }, (_, i) => topics[(pick.getDate() * 7 + i * 13) % topics.length].title);
  const detail = count ? titles.join(', ') : s.frozen.has(key(pick)) ? 'missed, saved by your freeze' : 'nothing read';
  let year = '', total = 0;
  for (let k = 363 + (TODAY.getDay() + 6) % 7; k >= 0; k--) { const d = addDays(TODAY, -k); total += history.get(key(d)) || 0; year += `<i class="${cls(d)}"></i>`; }
  const used = s.freezeUsedOn && new Date(s.freezeUsedOn + 'T00:00').toLocaleDateString('en', { weekday: 'long' });
  return `<div class="stats"><div><b>${s.streak}</b><span>day streak</span></div><div><b>${s.best}</b><span>best streak</span></div><div><b>${total}</b><span>articles</span></div></div>
    <div class="freeze">${I.ice}<span>${used ? `This week’s freeze was used on ${used}. A new one arrives Monday.` : 'This week’s freeze is ready. It covers one missed day.'}</span></div>
    <div><div class="row"><button class="icon" id="pm" aria-label="Previous month">${I.back}</button><b>${month.toLocaleString('en', { month: 'long', year: 'numeric' })}</b><button class="icon" id="nm" aria-label="Next month">${I.right}</button></div><div class="cal">${cells}</div></div>
    <p class="note">${pick.toLocaleDateString('en', { day: 'numeric', month: 'short' })}: ${esc(detail)}</p>
    <p class="small">Last 12 months</p><div class="year" id="year">${year}</div>`;
}

/* ---------- sheets ---------- */
function sheet(html) {
  close();
  phone.insertAdjacentHTML('beforeend', `<div class="scrim"></div><section class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</section>`);
  $('.scrim').onclick = close;
}
function close() { $$('.scrim,.sheet').forEach(e => e.remove()); }

function route(t) {
  const line = topics.filter(x => x.track === t.track), i = line.indexOf(t);
  const before = line.slice(Math.max(0, i - 2), i), after = line.slice(i + 1, i + 3), missed = before.filter(x => !seen.has(x.slug));
  const li = (cls, mark, x, s) => `<li class="${cls}"><span class="dot">${mark}</span><span><b>${esc(x.title)}</b><span class="small">${s}</span></span></li>`;
  sheet(`<p class="small">${names[t.track]} · stop ${i + 1} of ${line.length}</p><h2>Start from here?</h2>
    <ul class="route">${before.map(x => seen.has(x.slug) ? li('done', '✓', x, 'You’ve read this') : li('miss', x.order, x, 'You skipped this one')).join('')}
    ${li('here', t.order, t, 'You are here')}${after.map(x => li('soon', x.order, x, 'Coming next')).join('')}</ul>
    ${missed.length ? `<p class="note" style="margin-bottom:14px">${missed.length === 1 ? 'One earlier stop makes' : 'Two earlier stops make'} this one much easier.</p>
      <button class="btn primary" id="prev">Read the earlier stop first</button><button class="text" id="start">Start from here anyway</button>`
      : `<button class="btn primary" id="start">Start from here</button>`}`);
  $('#start').onclick = close;
  if (missed.length) $('#prev').onclick = () => reader(missed[0]);
}

function profile() {
  sheet(`<h2>Your stuff</h2><div style="height:10px"></div>
    <div class="row line"><span>Theme</span><span class="seg"><button id="l" class="${dark ? '' : 'on'}">Light</button><button id="d" class="${dark ? 'on' : ''}">Dark</button></span></div>
    <div class="row line"><span>Streak freeze</span><span class="small">${status().freezeUsedOn ? 'Used this week' : '1 ready this week'}</span></div>
    <div class="row line"><span>Reminders</span><span class="small">8:30 · 17:30 · 21:30</span></div>
    <div class="row line"><span>Password</span><span class="small">Change</span></div>`);
  $('#l').onclick = () => { theme(false); profile(); };
  $('#d').onclick = () => { theme(true); profile(); };
}

/* ---------- reader ---------- */
const inline = s => esc(s).split(/(`[^`]+`)/).map((p, i) => i % 2 ? `<code>${p.slice(1, -1)}</code>`
  : p.replace(/\*\*([^*]+)\*\*/g, '<b class="key">$1</b>').replace(/==/g, '\u0000')).join('')
  .replace(/\u0000([^\u0000]+)\u0000/g, '<mark>$1</mark>');
function markdown(body) {
  const blocks = [];
  body = body.replace(/```\n([\s\S]*?)```/g, (_, c) => { blocks.push(`<pre><code>${esc(c.trimEnd())}</code></pre>`); return `\n\n@@${blocks.length - 1}\n\n`; });
  return body.split(/\n{2,}/).map(p => p.trim()).filter(Boolean).map(p => {
    if (p.startsWith('@@')) return blocks[+p.slice(2)];
    if (p === '{{predict}}') return p;
    if (p.startsWith('## ')) return `<h2>${inline(p.slice(3))}</h2>`;
    const list = p.split('\n');
    if (/^(\d+\.|-) /.test(p)) { const tag = p[0] === '-' ? 'ul' : 'ol'; return `<${tag}>${list.map(l => `<li>${inline(l.replace(/^(\d+\.|-) /, ''))}</li>`).join('')}</${tag}>`; }
    return `<p>${inline(p)}</p>`;
  }).join('');
}
const question = (q, id, label) => `<div class="card quiz" data-q="${id}"><p class="small">${label}</p><p class="q">${esc(q.q)}</p>
  ${q.options.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${'ABC'[i]}</kbd>${esc(o)}</button>`).join('')}<p class="why" aria-live="polite"></p></div>`;

function reader(t) {
  if ($('.dock')) back = here(); // opened from a page, not from another article
  close();
  const a = ART[t.slug];
  const top = `<div class="top"><button class="icon" id="x" aria-label="Close">${I.x}</button><div class="progress"><i id="bar"></i></div><button class="icon" id="map" aria-label="Show route">${I.progress}</button></div>`;
  if (!a) {
    const alt = written.find(w => w.track === t.track) || written[0];
    phone.innerHTML = `<section class="screen">${top}<article class="content"><h1>${esc(t.title)}</h1><p class="lead">This one hasn’t been written yet.</p><p>It is in the plan under ${names[t.track]}.</p><button class="btn primary" id="alt">Read “${esc(ART[alt.slug].title)}”</button></article></section>`;
    $('#x').onclick = () => back(); $('#map').onclick = () => route(t); $('#alt').onclick = () => reader(alt);
    return route(t);
  }
  const questions = [a.blocks[0].data, ...a.quiz];
  phone.innerHTML = `<section class="screen">${top}
    <article class="content" id="page"><h1>${esc(a.title)}</h1><p class="lead">${esc(a.hook)}</p>
    ${markdown(a.body).replace('{{predict}}', question(questions[0], 0, 'Predict first'))}
    <h2>Test yourself</h2>${a.quiz.map((q, i) => question(q, i + 1, `Question ${i + 1} of 2`)).join('')}
    <details><summary>Words to know</summary>${a.glossary.map(g => `<p><b>${esc(g.term)}:</b> ${esc(g.def)}</p>`).join('')}</details>
    <details><summary>Go deeper</summary>${a.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join('')}</details>
    <p class="small" style="margin-top:10px">AI-written, checking pass pending.</p>
    <p class="note" id="end" style="margin-top:14px">${esc(a.teaser)}</p></article>
    <div class="foot"><button class="btn waiting" id="cta"></button></div></section>`;

  const page = $('#page'), cta = $('#cta'), answered = new Set();
  let reached = false, ready = false;
  // one button that changes with where you are
  function update() {
    const pct = Math.min(100, Math.max(4, page.scrollTop / (page.scrollHeight - page.clientHeight) * 100));
    $('#bar').style.width = pct + '%';
    if (pct > 96) reached = true;
    const left = [1, 2].filter(i => !answered.has(i)).length;
    const nowReady = reached && !left;
    if (nowReady) cta.innerHTML = 'Got it!';
    else if (!left) cta.innerHTML = `Scroll to the end<i style="width:${pct}%"></i>`;
    else if (pct > 55) cta.innerHTML = `Jump to quiz · ${left} left<i style="width:${pct}%"></i>`;
    else cta.innerHTML = `Keep reading<i style="width:${pct}%"></i>`;
    if (nowReady && !ready) { ready = true; cta.className = 'btn primary pop'; }
  }
  page.onscroll = update; update();
  cta.onclick = () => {
    if (ready) return win(t);
    const next = [1, 2].find(i => !answered.has(i));
    const target = next ? $(`[data-q="${next}"]`) : $('#end');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  $$('.quiz').forEach(box => {
    const id = +box.dataset.q, q = questions[id], why = box.querySelector('.why');
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === q.answer;
      b.classList.add(ok ? 'good' : 'bad'); b.querySelector('kbd').textContent = ok ? '✓' : '✕';
      why.style.color = ok ? (dark ? '#6FD6A0' : '#157347') : (dark ? '#FF8A80' : '#C9291D');
      // the prediction can be retried; quiz questions get one try and then show the answer
      if (!ok && id === 0) { why.textContent = 'Not this one. Try again.'; return; }
      why.textContent = (ok ? 'Correct. ' : 'Not quite. ') + q.why;
      const right = box.querySelector(`[data-i="${q.answer}"]`);
      right.classList.add('good'); right.querySelector('kbd').textContent = '✓';
      box.querySelectorAll('.opt').forEach(o => o.disabled = true);
      answered.add(id); update();
    });
  });
  $('#x').onclick = () => back(); $('#map').onclick = () => route(t);
  markAbbr(page);
  route(t);
}

// underline each abbreviation the first time it appears; tapping shows the full form
function markAbbr(root) {
  const done = new Set(), nodes = [], walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('pre,code,button,a,summary,h1')) nodes.push(walk.currentNode);
  for (const node of nodes) {
    const parts = node.textContent.split(/\b([A-Z][A-Za-z0-9]*[A-Z0-9]s?)\b/);
    if (parts.length < 2) continue;
    const frag = document.createDocumentFragment();
    parts.forEach((part, i) => {
      const k = i % 2 ? (ABBR[part] ? part : part.replace(/s$/, '')) : null;
      if (!k || !ABBR[k] || done.has(k)) return frag.append(part);
      done.add(k);
      const b = document.createElement('button');
      b.className = 'abbr'; b.textContent = part;
      b.onclick = () => { sheet(`<p class="small">${k} stands for</p><h2>${esc(ABBR[k][0])}</h2><p style="margin:12px 0 18px;line-height:1.5">${esc(ABBR[k][1])}</p><button class="btn primary" id="ok">Back to reading</button>`); $('#ok').onclick = close; };
      frag.append(b);
    });
    node.replaceWith(frag);
  }
}

function win(t) {
  seen.add(t.slug); justRead = true;
  history.set(key(TODAY), (history.get(key(TODAY)) || 0) + 1);
  phone.insertAdjacentHTML('beforeend', `<div class="win"><div class="mid">${chip}<p style="margin-top:10px;font-weight:700">You can now explain</p><h2>${esc(ART[t.slug].explain)}</h2></div><button class="btn" id="done">Done for today</button><button class="text" id="more">Read one more</button></div>`);
  const w = $('.win'), c = ['#FFC53D', '#2BD49A', '#FBF5E9', '#FF8A8A'];
  for (let i = 0; i < 28; i++) w.insertAdjacentHTML('beforeend', `<i class="bit" style="left:${i * 37 % 100}%;background:${c[i % 4]};animation-delay:${i % 7 / 10}s"></i>`);
  $('#done').onclick = home;
  $('#more').onclick = () => reader(todaysPick());
}

function theme(on) { dark = on; phone.classList.toggle('dark', on); }
$('#tDark').onclick = () => theme(!dark);
$('#tHome').onclick = () => { reset(); lastPage = 0; home(); };
home();
