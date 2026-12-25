import React from 'react';

/**
 * Seven bespoke flat-ink Bauhaus / Swiss print posters (viewBox 640x400).
 * Strictly locked to the 4-color editorial palette:
 *   Obsidian  #0D0D0D
 *   Paper     #F2F0EA
 *   Vermilion #E03B24
 *   Cobalt    #1046B8
 */

function VardisPoster() {
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VARDİS poster">
      <defs>
        <pattern id="vardis-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#0D0D0D" strokeWidth="2.4" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#0D0D0D" />
      {/* Interlocking Bauhaus CP-SAT Shift Schedule Blocks */}
      {/* Right vermilion architectural field */}
      <rect x="320" y="0" width="320" height="224" fill="#E03B24" />
      <rect x="480" y="112" width="160" height="112" fill="#0D0D0D" />
      {/* Row-by-row shift schedule interlocking blocks */}
      <rect x="0" y="168" width="160" height="56" fill="#E03B24" />
      <rect x="160" y="168" width="160" height="56" fill="#0D0D0D" />
      <rect x="320" y="168" width="160" height="56" fill="#E03B24" />

      <rect x="0" y="224" width="240" height="56" fill="#E03B24" />
      <rect x="240" y="224" width="80" height="56" fill="#F2F0EA" />
      <rect x="320" y="224" width="80" height="56" fill="#0D0D0D" />
      <rect x="400" y="224" width="160" height="56" fill="#E03B24" />
      <rect x="560" y="224" width="80" height="56" fill="#F2F0EA" />

      <rect x="80" y="280" width="160" height="60" fill="#0D0D0D" />
      <rect x="240" y="280" width="160" height="60" fill="#E03B24" />
      <rect x="400" y="280" width="80" height="60" fill="#F2F0EA" />
      <rect x="400" y="280" width="80" height="60" fill="url(#vardis-hatch)" opacity="0.65" />
      <rect x="480" y="280" width="160" height="60" fill="#0D0D0D" />

      <rect x="0" y="340" width="320" height="60" fill="#E03B24" />
      <rect x="320" y="340" width="160" height="60" fill="#0D0D0D" />
      <rect x="480" y="340" width="160" height="60" fill="#E03B24" />

      {/* Subtle architectural hour grid hairlines */}
      <g stroke="#F2F0EA" strokeOpacity="0.14" strokeWidth="1">
        <line x1="80" y1="168" x2="80" y2="400" />
        <line x1="160" y1="168" x2="160" y2="400" />
        <line x1="240" y1="168" x2="240" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="400" y1="168" x2="400" y2="400" />
        <line x1="480" y1="168" x2="480" y2="400" />
        <line x1="560" y1="168" x2="560" y2="400" />
      </g>

      {/* Poster Typography */}
      <text x="36" y="64" fill="#A6A39B" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">01</text>
      <text x="36" y="120" fill="#F2F0EA" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="50" letterSpacing="-1.5">VARDİS</text>
      <text x="504" y="182" fill="#F2F0EA" fontFamily="'IBM Plex Mono', monospace" fontSize="15" letterSpacing="1.2">23s · 0 ERR</text>
    </svg>
  );
}

function EpiasPoster() {
  const curveBase = 'M -20 302 C 65 302, 115 278, 175 218 C 235 158, 285 268, 345 256 C 405 244, 455 82, 520 96 C 570 107, 608 206, 660 206';
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EPİAŞ Dashboard poster">
      <rect width="640" height="400" fill="#1046B8" />
      {/* Subtle cobalt coordinate grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1">
        <line x1="0" y1="100" x2="640" y2="100" />
        <line x1="0" y1="200" x2="640" y2="200" />
        <line x1="0" y1="300" x2="640" y2="300" />
        <line x1="160" y1="0" x2="160" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="480" y1="0" x2="480" y2="400" />
      </g>

      {/* Diagonal vermilion benchmark band behind the harmonic load curve */}
      <polygon points="0,334 640,126 640,162 0,368" fill="#E03B24" />

      {/* Multi-ribbon Japanese woodblock / Bauhaus harmonic load wave */}
      <g fill="none" strokeLinecap="butt">
        <path d={curveBase} stroke="#0D0D0D" strokeWidth="54" />
        <path d={curveBase} stroke="#F2F0EA" strokeWidth="42" />
        <path d={curveBase} stroke="#0D0D0D" strokeWidth="32" />
        <path d={curveBase} stroke="#F2F0EA" strokeWidth="22" />
        <path d={curveBase} stroke="#0D0D0D" strokeWidth="12" />
        <path d={curveBase} stroke="#F2F0EA" strokeWidth="4" />
      </g>

      {/* Poster Typography */}
      <text x="36" y="64" fill="rgba(255,255,255,0.72)" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">02</text>
      <text x="36" y="120" fill="#FFFFFF" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="50" letterSpacing="-1.5">EPİAŞ</text>
      <text x="604" y="362" textAnchor="end" fill="#FFFFFF" fontFamily="'IBM Plex Mono', monospace" fontWeight="500" fontSize="22" letterSpacing="0.5">2.19% MAPE</text>
    </svg>
  );
}

function RagPoster() {
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAG Assistant poster">
      <defs>
        <pattern id="rag-dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.8" fill="#0D0D0D" />
        </pattern>
        <pattern id="rag-stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="5" height="12" fill="#0D0D0D" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#F2F0EA" />

      {/* Bauhaus diagonal vector-retrieval beams */}
      <polygon points="460,0 568,0 248,400 140,400" fill="#E03B24" />
      <polygon points="590,0 640,0 640,74 378,400 318,400" fill="#0D0D0D" />
      <polygon points="0,280 120,280 0,400" fill="#E03B24" />

      {/* Halftone document-chunk rectangles */}
      <rect x="134" y="196" width="196" height="148" fill="#F2F0EA" stroke="#0D0D0D" strokeWidth="1.5" />
      <rect x="134" y="196" width="196" height="148" fill="url(#rag-dots)" />

      <rect x="412" y="196" width="192" height="156" fill="#F2F0EA" stroke="#0D0D0D" strokeWidth="1.5" />
      <rect x="412" y="196" width="192" height="156" fill="url(#rag-dots)" />

      {/* Crisp geometric retrieval cutout */}
      <rect x="412" y="0" width="96" height="136" fill="url(#rag-stripes)" />
      <rect x="524" y="302" width="116" height="98" fill="#E03B24" />

      {/* Poster Typography */}
      <text x="36" y="64" fill="#66635C" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">03</text>
      <text x="36" y="120" fill="#0D0D0D" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="46" letterSpacing="-1.2">LOCAL RAG</text>
      <text x="36" y="156" fill="#66635C" fontFamily="'IBM Plex Mono', monospace" fontSize="13" letterSpacing="1.2">ON-DEVICE · SQLITE</text>
    </svg>
  );
}

function VeraPoster() {
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vera Finance poster">
      <rect width="640" height="400" fill="#F2F0EA" />
      {/* Left solid cobalt architectural half */}
      <rect x="0" y="0" width="292" height="400" fill="#1046B8" />
      {/* Bottom vermilion quarter-arc balance motif */}
      <path d="M 292 400 L 292 172 A 228 228 0 0 1 520 400 Z" fill="#E03B24" />
      {/* Concentric hairline ledger rings */}
      <g fill="none" stroke="#0D0D0D" strokeWidth="2.5">
        <circle cx="484" cy="184" r="118" />
        <circle cx="484" cy="184" r="82" />
        <circle cx="484" cy="184" r="46" />
      </g>
      {/* Crisp black ledger projection bars */}
      <rect x="484" y="184" width="156" height="14" fill="#0D0D0D" />
      <rect x="484" y="210" width="114" height="14" fill="#0D0D0D" />
      <rect x="484" y="236" width="76" height="14" fill="#0D0D0D" />
      {/* Bold sculptural V cut */}
      <polygon points="36,246 86,246 132,356 178,246 228,246 154,400 110,400" fill="#F2F0EA" />

      <text x="36" y="64" fill="rgba(255,255,255,0.72)" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">04</text>
      <text x="36" y="120" fill="#FFFFFF" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="48" letterSpacing="-1.4">VERA</text>
      <text x="36" y="156" fill="rgba(255,255,255,0.8)" fontFamily="'IBM Plex Mono', monospace" fontSize="14" letterSpacing="1.4">FINANCE · iOS</text>
    </svg>
  );
}

function IeeePoster() {
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IEEE TEDU poster">
      <rect width="640" height="400" fill="#0D0D0D" />
      {/* Cobalt signal grid right half */}
      <rect x="304" y="0" width="336" height="400" fill="#1046B8" />
      {/* Parallel horizontal broadcast/editorial bars */}
      <g fill="#F2F0EA">
        <rect x="304" y="44" width="268" height="14" />
        <rect x="304" y="84" width="204" height="14" />
        <rect x="304" y="124" width="300" height="14" />
        <rect x="304" y="164" width="164" height="14" />
        <rect x="304" y="204" width="248" height="14" />
        <rect x="304" y="244" width="290" height="14" />
        <rect x="304" y="284" width="186" height="14" />
        <rect x="304" y="324" width="234" height="14" />
      </g>
      {/* Vermilion geometric beacon */}
      <circle cx="152" cy="284" r="68" fill="#E03B24" />
      <circle cx="152" cy="284" r="24" fill="#0D0D0D" />
      <line x1="0" y1="284" x2="304" y2="284" stroke="#F2F0EA" strokeWidth="2" />

      <text x="36" y="64" fill="#A6A39B" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">05</text>
      <text x="36" y="120" fill="#F2F0EA" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="46" letterSpacing="-1.2">IEEE</text>
      <text x="36" y="164" fill="#F2F0EA" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="46" letterSpacing="-1.2">TEDU</text>
    </svg>
  );
}

function RoomerangPoster() {
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Roomerang poster">
      <rect width="640" height="400" fill="#F2F0EA" />
      {/* Architectural hotel arch / room-key modular Bauhaus print */}
      <rect x="360" y="0" width="280" height="400" fill="#E03B24" />
      {/* Arch doorway cutout */}
      <path d="M 424 400 L 424 196 A 76 76 0 0 1 576 196 L 576 400 Z" fill="#F2F0EA" />
      <path d="M 464 400 L 464 218 A 36 36 0 0 1 536 218 L 536 400 Z" fill="#0D0D0D" />
      {/* Left architectural corridor grid */}
      <rect x="0" y="216" width="360" height="184" fill="#0D0D0D" />
      <rect x="36" y="252" width="112" height="112" fill="#1046B8" />
      <rect x="168" y="252" width="156" height="48" fill="#F2F0EA" />
      <rect x="168" y="316" width="156" height="48" fill="#E03B24" />

      <text x="36" y="64" fill="#66635C" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">06</text>
      <text x="36" y="120" fill="#0D0D0D" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="44" letterSpacing="-1.2">ROOMERANG</text>
      <text x="36" y="156" fill="#66635C" fontFamily="'IBM Plex Mono', monospace" fontSize="13" letterSpacing="1.2">UI PROTOTYPE · SRS / SDD</text>
    </svg>
  );
}

function HospitalPoster() {
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hospital DBMS poster">
      <rect width="640" height="400" fill="#0D0D0D" />
      {/* Orthogonal Relational Schema Blueprint */}
      <g stroke="#F2F0EA" strokeWidth="2.5" fill="none">
        <path d="M 110 218 L 110 296 L 310 296" />
        <path d="M 310 206 L 310 344 L 520 344" />
        <path d="M 310 206 L 520 206 L 520 280" />
        <path d="M 180 218 L 520 218" stroke="#E03B24" strokeWidth="3" />
      </g>

      {/* Schema Entity Tables */}
      <rect x="36" y="182" width="144" height="58" fill="#1046B8" />
      <rect x="36" y="182" width="144" height="16" fill="#F2F0EA" />

      <rect x="244" y="168" width="136" height="68" fill="#E03B24" />
      <rect x="244" y="168" width="136" height="16" fill="#F2F0EA" />

      <rect x="456" y="122" width="148" height="64" fill="#F2F0EA" />
      <rect x="456" y="122" width="148" height="16" fill="#1046B8" />

      <rect x="456" y="280" width="148" height="84" fill="#1046B8" />
      <rect x="456" y="280" width="148" height="16" fill="#E03B24" />

      <rect x="244" y="278" width="136" height="86" fill="#F2F0EA" />
      <rect x="244" y="278" width="136" height="16" fill="#0D0D0D" stroke="#F2F0EA" strokeWidth="1.5" />

      <rect x="36" y="310" width="144" height="54" fill="#171716" stroke="#F2F0EA" strokeWidth="1.5" />

      {/* Poster Typography */}
      <text x="36" y="64" fill="#A6A39B" fontFamily="'IBM Plex Mono', monospace" fontSize="18" letterSpacing="2">07</text>
      <text x="36" y="118" fill="#F2F0EA" fontFamily="'Instrument Sans', sans-serif" fontWeight="700" fontSize="42" letterSpacing="-1.2">HOSPITAL DBMS</text>
      <text x="36" y="148" fill="#A6A39B" fontFamily="'IBM Plex Mono', monospace" fontSize="13" letterSpacing="1.2">8 TABLES · RELATIONAL SQL</text>
    </svg>
  );
}

const POSTER_MAP = {
  vardis: VardisPoster,
  epias: EpiasPoster,
  rag: RagPoster,
  vera: VeraPoster,
  ieee: IeeePoster,
  roomerang: RoomerangPoster,
  hospital: HospitalPoster,
};

export function ProjectPoster({ projectId }) {
  const Component = POSTER_MAP[projectId] || VardisPoster;
  return <Component />;
}
