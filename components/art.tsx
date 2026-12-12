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

/** The Business mascot: a plain suit, dark glasses, arms crossed, a neutral face. */
export const Agent = () => (
  <svg className="chip" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M10 100V74c0-12 8-20 22-22h36c14 2 22 10 22 22v26z" fill="#2B2848" stroke="#1D1A33" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M38 52l12 20 12-20z" fill="#FBF5E9" stroke="#1D1A33" strokeWidth="3" strokeLinejoin="round" />
    <path d="M47 57h6l2 14-5 5-5-5z" fill="#1D1A33" />
    <path d="M38 52L30 76M62 52l8 24" stroke="#6B678F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <rect x="8" y="58" width="19" height="36" rx="9" fill="#2B2848" stroke="#1D1A33" strokeWidth="3.5" />
    <rect x="73" y="58" width="19" height="36" rx="9" fill="#2B2848" stroke="#1D1A33" strokeWidth="3.5" />
    <rect x="20" y="68" width="60" height="13" rx="6.5" fill="#2B2848" stroke="#1D1A33" strokeWidth="3.5" />
    <rect x="20" y="79" width="60" height="13" rx="6.5" fill="#34305A" stroke="#1D1A33" strokeWidth="3.5" />
    <rect x="62" y="69" width="16" height="11" rx="5" fill="#E0B48C" stroke="#1D1A33" strokeWidth="3" />
    <rect x="22" y="80" width="16" height="11" rx="5" fill="#E0B48C" stroke="#1D1A33" strokeWidth="3" />
    <path d="M68 70.5v8M73 70.5v8M28 81.5v8M33 81.5v8" stroke="#1D1A33" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="41" y="40" width="18" height="14" rx="4" fill="#E0B48C" stroke="#1D1A33" strokeWidth="3" />
    <rect x="27" y="4" width="46" height="45" rx="16" fill="#E0B48C" stroke="#1D1A33" strokeWidth="3.5" />
    <ellipse cx="38" cy="11" rx="6" ry="2.5" fill="#F3D4B0" transform="rotate(-18 38 11)" />
    <path d="M24 24h52c1 0 2 1 1 3l-4 9c-1 3-4 4-7 4H55c-3 0-4-3-5-3s-2 3-5 3H34c-3 0-6-1-7-4l-4-9c-1-2 0-3 1-3z" fill="#1D1A33" />
    <path d="M32 27l-4 9M38 27l-4 9M62 27l-4 9M68 27l-4 9" stroke="#6B678F" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M43 42h14" stroke="#1D1A33" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
