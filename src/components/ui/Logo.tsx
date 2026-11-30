/** Original FINTRIXITY mark: a ring cut by a vertical slit of light (docs/brand/logo.md). */
export function LogoDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="slit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4E6" />
          <stop offset=".38" stopColor="#FFB347" />
          <stop offset="1" stopColor="#FF5A1F" />
        </linearGradient>
        <mask id="cut">
          <rect width="24" height="24" fill="#fff" />
          <rect x="9.6" y="0" width="4.8" height="24" fill="#000" />
        </mask>
        <symbol id="mark" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="7.6" fill="none" stroke="#F5F5F4" strokeWidth="3.2" mask="url(#cut)" />
          <rect x="10.8" y="1" width="2.4" height="22" rx="1.2" fill="url(#slit)" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Mark() {
  return (
    <svg aria-hidden="true" focusable="false">
      <use href="#mark" />
    </svg>
  );
}

export function Brand({ style }: { style?: React.CSSProperties }) {
  return (
    <a className="brand" href="#top" aria-label="FINTRIXITY home" style={style}>
      <Mark />
      FINTRIXITY
    </a>
  );
}
