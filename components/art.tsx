// Icons, the die, Chip the mascot and the ticket artwork.
const icon = (d: React.ReactNode) => <svg className="i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

export const I = {
  x: icon(<path d="M6 6l12 12M18 6L6 18" />),
  back: icon(<path d="M15 5l-7 7 7 7" />),
  right: icon(<path d="M9 5l7 7-7 7" />),
  arrow: icon(<path d="M4 12h15M13 6l6 6-6 6" />),
  search: icon(<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>),
  home: icon(<path d="M4 11l8-7 8 7v7a2 2 0 01-2 2h-3v-6H9v6H6a2 2 0 01-2-2z" />),
  explore: icon(<><rect x="4" y="4" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="2" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" /></>),
  progress: icon(<><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H14a3.5 3.5 0 000-7h-4a3.5 3.5 0 010-7h5.5" /></>),
  ice: icon(<path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9" />),
};

const Face = ({ d, c }: { d: string; c: string }) => <path d={d} fill={c} stroke={c} strokeWidth="5" strokeLinejoin="round" />;
const Pip = ({ x, y, rx, ry, turn, c }: { x: number; y: number; rx: number; ry: number; turn: number; c: string }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c} transform={`rotate(${turn} ${x} ${y})`} />
);

export const Die = () => (
  <svg className="die" viewBox="0 0 48 50" aria-hidden="true">
    <Face d="M5.5 14.5L24 25V46L5.5 35.5z" c="#E3E0F3" />
    <Face d="M42.5 14.5L24 25V46L42.5 35.5z" c="#C6C2E6" />
    <Face d="M24 4L42.5 14.5 24 25 5.5 14.5z" c="#FFFFFF" />
    <Pip x={24} y={14.5} rx={4.6} ry={2.9} turn={0} c="#3D45E0" />
    <Pip x={11.5} y={24.5} rx={2.3} ry={2.9} turn={-28} c="#1D1A33" />
    <Pip x={18} y={36} rx={2.3} ry={2.9} turn={-28} c="#1D1A33" />
    <Pip x={37.5} y={22.5} rx={2.2} ry={2.8} turn={28} c="#1D1A33" />
    <Pip x={33.2} y={30.5} rx={2.2} ry={2.8} turn={28} c="#1D1A33" />
    <Pip x={29} y={38.5} rx={2.2} ry={2.8} turn={28} c="#1D1A33" />
  </svg>
);

export const Chip = () => (
  <svg className="chip" viewBox="0 0 100 100" aria-hidden="true">
    <g fill="#FFC53D" stroke="#1D1A33" strokeWidth="2.5">
      {[34, 50, 66].map((v) => (
        <g key={v}>
          <rect x="9" y={v - 4} width="16" height="8" rx="3" /><rect x="75" y={v - 4} width="16" height="8" rx="3" />
          <rect x={v - 4} y="9" width="8" height="16" rx="3" /><rect x={v - 4} y="75" width="8" height="16" rx="3" />
        </g>
      ))}
    </g>
    <rect x="20" y="20" width="60" height="60" rx="13" fill="#2BD49A" stroke="#1D1A33" strokeWidth="3.5" />
    <rect x="28" y="28" width="44" height="44" rx="9" fill="#1D1A33" />
    <path d="M36 46q5-7 10 0M54 46q5-7 10 0" fill="none" stroke="#7DFFD0" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M42 55q8 11 16 0z" fill="#7DFFD0" stroke="#7DFFD0" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="35" cy="57" r="3" fill="#FF8A8A" /><circle cx="65" cy="57" r="3" fill="#FF8A8A" />
  </svg>
);

export const TicketArt = () => (
  // the lines run far past the box so a wide card is filled without enlarging (and cutting off) the stops
  <svg className="art" viewBox="0 6 330 112" aria-hidden="true" style={{ overflow: 'visible' }}>
    <g fill="none" stroke="#FBF5E9" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-900 100H60L96 64H170L194 86H1240" /><path d="M-900 52H40L74 18H1240" opacity=".3" />
    </g>
    <g fill="#FFC53D" stroke="#1D1A33" strokeWidth="3"><circle cx="34" cy="100" r="8" /><circle cx="96" cy="64" r="8" /></g>
    <circle cx="145" cy="64" r="8" fill="#FBF5E9" stroke="#1D1A33" strokeWidth="3" />
  </svg>
);

/** The Business mascot: a sharp suit, dark glasses, slicked back hair, a red tie, a neutral face. */
export const Agent = ({ blue = false }: { blue?: boolean }) => (
  <svg className="chip" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M4 100V80c0-14 10-23 26-25h40c16 2 26 11 26 25v20z" fill={blue ? '#2E35B0' : '#1B1C2B'} stroke="#14152B" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M36 54h28L50 82z" fill="#FBF5E9" stroke="#14152B" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M33 53l5 2 12 27-7 12-20-10 4-14z" fill={blue ? '#5A62F0' : '#3C3F5C'} stroke="#14152B" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M67 53l-5 2-12 27 7 12 20-10-4-14z" fill={blue ? '#5A62F0' : '#3C3F5C'} stroke="#14152B" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M38 55l-6-6 6-2 4 8zM62 55l6-6-6-2-4 8z" fill="#FBF5E9" stroke="#14152B" strokeWidth="2.2" strokeLinejoin="round" />
    <rect x="42" y="42" width="16" height="14" rx="4" fill="#82502D" stroke="#14152B" strokeWidth="2.6" />
    <path d="M45 56h10l1.5 6h-13z" fill="#D63B2F" stroke="#14152B" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M46.5 62h7l3.5 25-7 5-7-5z" fill="#D63B2F" stroke="#14152B" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M17 78l8-1 1 6-8 1z" fill="#FBF5E9" stroke="#14152B" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="50" cy="96" r="1.6" fill="#14152B" />
    <circle cx="27.5" cy="32" r="4.5" fill="#9A6238" stroke="#14152B" strokeWidth="2.6" />
    <circle cx="72.5" cy="32" r="4.5" fill="#9A6238" stroke="#14152B" strokeWidth="2.6" />
    <rect x="28" y="8" width="44" height="42" rx="17" fill="#9A6238" stroke="#14152B" strokeWidth="3.2" />
    <path d="M27 27C24 9 37 3 50 3s26 6 23 24c-2-9-10-14-23-14S29 18 27 27z" fill="#14152B" />
    <rect x="30" y="25" width="18" height="13" rx="5" fill="#0C0D1C" />
    <rect x="52" y="25" width="18" height="13" rx="5" fill="#0C0D1C" />
    <path d="M48 29h4M30 28l-3 1M70 28l3 1" stroke="#0C0D1C" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M34 28l4-1M56 28l4-1" stroke="#7A7FB0" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M44 43h12" stroke="#14152B" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

// The app icon: dark L with a flame. Used on the loading screen so it matches the home screen icon.
export const Logo = () => (
  <svg viewBox="0 0 100 100" role="img" aria-label="Lexicon">
    <rect width="100" height="100" rx="22" fill="#FFC53D" />
    <g transform="translate(50 50) translate(-50 -47)">
      <path d="M30 44 H50 V72 H70 V88 H30 Z" fill="#1D1A33" />
      <g className="flame" transform="translate(40 26) scale(.6)">
        <path d="M0 -34 C6 -18 22 -10 22 8 C22 22 12 32 0 32 C-12 32 -22 22 -22 8 C-22 -2 -16 -8 -12 -16 C-10 -8 -6 -6 -4 -8 C-6 -18 -4 -28 0 -34 Z" fill="#E8362B" stroke="#1D1A33" strokeWidth="5" strokeLinejoin="round" />
        <path d="M0 -6 C4 2 12 6 12 16 C12 24 6 30 0 30 C-6 30 -12 24 -12 16 C-12 8 -4 6 0 -6 Z" fill="#FBF5E9" transform="translate(0 3) scale(.8)" />
      </g>
    </g>
  </svg>
);
