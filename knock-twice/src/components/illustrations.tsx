/**
 * Original line illustrations in the brand's doorway style.
 * They are schematic drawings — they don't depict a specific product or a
 * completed job, so they can't misrepresent our work or the brands we install.
 */

const BRASS = 'var(--color-brass-light)';

export function EntryIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 500" className={className} role="img" aria-labelledby="entry-ill-title">
      <title id="entry-ill-title">Drawing of a front entrance with a video doorbell beside the door and a camera under the eave</title>
      {/* eave and walls */}
      <path d="M14 78h392" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <path d="M30 70h360" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <path d="M40 80v372M390 80v372" stroke="currentColor" strokeWidth="1" opacity="0.22" />
      {[120, 180, 240, 300, 360, 420].map((y) => (
        <path key={y} d={`M40 ${y}h64M330 ${y}h60`} stroke="currentColor" strokeWidth="1" opacity="0.1" />
      ))}

      {/* camera field of view */}
      <path d="M322 132 L176 452 L362 452 Z" fill={BRASS} opacity="0.07" />
      <path d="M322 132 L176 452 M322 132 L362 452" stroke={BRASS} strokeWidth="1.2" strokeDasharray="3 6" opacity="0.8" />
      {/* camera */}
      <rect x="352" y="80" width="7" height="20" fill="currentColor" />
      <path d="M355 99 L342 113" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <g transform="rotate(28 330 120)">
        <rect x="306" y="107" width="50" height="26" rx="8" fill="var(--color-ink)" stroke="currentColor" strokeWidth="2" />
        <circle cx="314" cy="120" r="6.5" fill="none" stroke={BRASS} strokeWidth="2" />
        <circle cx="314" cy="120" r="2" fill={BRASS} />
      </g>

      {/* doorway: post and rising lintel, as in the logo */}
      <path d="M116 152 L302 110 L302 124 L130 164 L130 452 L116 452 Z" fill="currentColor" />
      {/* door */}
      <rect x="146" y="176" width="122" height="276" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="164" y="196" width="86" height="104" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <rect x="164" y="318" width="86" height="116" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="254" cy="310" r="5" fill={BRASS} />

      {/* two knocks */}
      <path className="knock-stroke" d="M290 218 L330 190 L337 202 L294 226 Z" fill={BRASS} />
      <path className="knock-stroke" d="M292 244 L338 243 L335 255 L293 251 Z" fill={BRASS} />

      {/* video doorbell */}
      <rect x="286" y="282" width="18" height="38" rx="8" fill="var(--color-ink)" stroke={BRASS} strokeWidth="2" />
      <circle cx="295" cy="293" r="3.4" fill={BRASS} />
      <circle cx="295" cy="309" r="4.5" fill="none" stroke={BRASS} strokeWidth="1.6" />

      {/* porch lantern */}
      <path d="M100 236 h-14" stroke="currentColor" strokeWidth="3" />
      <path d="M72 230 h20 l-3 8 h-14 z" fill="currentColor" />
      <rect x="74" y="238" width="16" height="26" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="82" cy="251" r="16" fill={BRASS} opacity="0.12" />
      <circle cx="82" cy="251" r="3" fill={BRASS} />

      {/* steps, ground, planter */}
      <rect x="128" y="452" width="160" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="114" y="464" width="188" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M0 476h420" stroke="currentColor" strokeWidth="2" />
      <path d="M326 444 h30 l-4 32 h-22 z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M341 444 C341 420 330 408 318 402 M341 444 C342 418 352 404 366 398 M341 444 C340 426 341 412 343 396" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.8" />
    </svg>
  );
}

type Small = 'camera' | 'alarm' | 'doorbell' | 'toolkit' | 'support';

export function ServiceIllustration({ name, className = '' }: { name: Small; className?: string }) {
  const common = { viewBox: '0 0 240 200', className, 'aria-hidden': true, focusable: false } as const;
  switch (name) {
    case 'camera':
      return (
        <svg {...common}>
          <path d="M40 20v170" stroke="currentColor" strokeWidth="2" />
          <path d="M40 46h16M56 38v16" stroke="currentColor" strokeWidth="5" />
          <path d="M56 46 L74 58" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <g transform="rotate(22 104 70)">
            <rect x="70" y="52" width="78" height="38" rx="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="136" cy="71" r="10" fill="none" stroke={BRASS} strokeWidth="2.5" />
            <circle cx="136" cy="71" r="3" fill={BRASS} />
          </g>
          <path d="M140 98 L222 150 M140 98 L176 192" stroke={BRASS} strokeWidth="1.5" strokeDasharray="3 6" />
          <path d="M140 98 L222 150 L176 192 Z" fill={BRASS} opacity="0.08" />
        </svg>
      );
    case 'alarm':
      return (
        <svg {...common}>
          <rect x="30" y="34" width="84" height="128" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="42" y="46" width="60" height="20" rx="2" fill="none" stroke={BRASS} strokeWidth="2" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={52 + c * 20} cy={84 + r * 20} r="4.5" fill="currentColor" opacity={r === 3 && c !== 1 ? 0.45 : 0.9} />),
          )}
          <rect x="140" y="36" width="72" height="126" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M176 36v126M140 99h72" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
          <rect x="166" y="108" width="7" height="22" fill={BRASS} />
          <rect x="179" y="108" width="7" height="22" fill={BRASS} />
        </svg>
      );
    case 'doorbell':
      return (
        <svg {...common}>
          <path d="M40 54 L170 26 L170 36 L50 64 L50 190 L40 190 Z" fill="currentColor" />
          <path d="M62 72h96v118" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
          <rect x="178" y="86" width="30" height="66" rx="14" fill="none" stroke={BRASS} strokeWidth="2.5" />
          <circle cx="193" cy="104" r="6" fill={BRASS} />
          <circle cx="193" cy="132" r="8" fill="none" stroke={BRASS} strokeWidth="2" />
          <path d="M112 100 L146 80 L150 88 L114 106 Z M114 124 L152 124 L150 132 L115 130 Z" fill="currentColor" opacity="0.85" />
        </svg>
      );
    case 'toolkit':
      return (
        <svg {...common}>
          <path d="M34 92 h172 v84 h-172 z" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M34 92 L18 64 h70 l16 28 M206 92 l16 -28 h-70 l-16 28" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.6" />
          <g transform="rotate(-10 120 58)">
            <rect x="88" y="38" width="64" height="34" rx="11" fill="none" stroke={BRASS} strokeWidth="2.5" />
            <circle cx="138" cy="55" r="7" fill="none" stroke={BRASS} strokeWidth="2" />
          </g>
          <path d="M96 132 l16 16 l34 -34" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      );
    case 'support':
      return (
        <svg {...common}>
          <rect x="82" y="20" width="76" height="160" rx="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M110 32h20" stroke="currentColor" strokeWidth="2" />
          <path d="M120 128 a6 6 0 1 1 0.1 0" fill={BRASS} />
          <path d="M100 108 a28 28 0 0 1 40 0 M90 94 a42 42 0 0 1 60 0 M80 80 a56 56 0 0 1 80 0" fill="none" stroke={BRASS} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M176 70 L206 52 L210 60 L178 76 Z M178 94 L212 94 L210 102 L179 100 Z" fill="currentColor" opacity="0.85" />
          <path d="M100 152h40" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        </svg>
      );
  }
}
