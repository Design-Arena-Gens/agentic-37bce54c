export default function AnimatedCat() {
  return (
    <div className="canvas" aria-label="Stylized cartoon black cat doing a morning workout on a yoga mat">
      <svg viewBox="0 0 600 420" role="img" aria-labelledby="title desc">
        <title id="title">Morning workout cat</title>
        <desc id="desc">A stylized, realistic cartoon black cat on a pastel yoga mat, stretching, doing sit-ups, and lifting tiny dumbbells with energetic motion.</desc>

        {/* Background soft blobs */}
        <defs>
          <linearGradient id="matGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--pastel-blue)"/>
            <stop offset="100%" stopColor="var(--pastel-mint)"/>
          </linearGradient>
        </defs>

        {/* Floor / Mat */}
        <g className="group mat-shadow">
          <rect x="120" y="330" rx="16" ry="16" width="360" height="28" fill="url(#matGrad)" />
          <rect x="130" y="338" rx="14" ry="14" width="340" height="12" fill="var(--mat)" opacity="0.6" />
        </g>

        {/* Sparkles for upbeat vibe */}
        <g className="sparkle">
          <circle cx="90" cy="90" r="3" fill="var(--accent)" />
          <circle cx="520" cy="70" r="4" fill="var(--pastel-lilac)" />
          <circle cx="60" cy="260" r="2.5" fill="var(--pastel-pink)" />
          <circle cx="560" cy="220" r="3" fill="var(--pastel-blue)" />
        </g>

        {/* Cat */}
        <g className="cat group">
          {/* Tail */}
          <g className="tail group">
            <path d="M210 300 C170 310, 150 320, 145 305 C142 295, 160 288, 188 292" fill="none" stroke="var(--cat)" strokeWidth="14" strokeLinecap="round"/>
          </g>

          {/* Back legs */}
          <g className="group" transform="translate(0,0)">
            <ellipse cx="260" cy="315" rx="28" ry="16" fill="var(--cat)"/>
            <ellipse cx="340" cy="315" rx="28" ry="16" fill="var(--cat)"/>
          </g>

          {/* Torso */}
          <g className="torso group">
            <ellipse cx="300" cy="260" rx="88" ry="70" fill="var(--cat)"/>
            <ellipse cx="300" cy="250" rx="64" ry="48" fill="var(--cat-shine)" opacity="0.18"/>
          </g>

          {/* Head */}
          <g className="head group">
            {/* Ears */}
            <path d="M270 190 L285 160 L300 188 Z" fill="var(--cat)"/>
            <path d="M330 190 L315 160 L300 188 Z" fill="var(--cat)"/>
            {/* Face */}
            <circle cx="300" cy="200" r="38" fill="var(--cat)" />
            <circle cx="288" cy="198" r="6" fill="#fff" opacity="0.9"/>
            <circle cx="312" cy="198" r="6" fill="#fff" opacity="0.9"/>
            <circle cx="288" cy="198" r="3" fill="#262626"/>
            <circle cx="312" cy="198" r="3" fill="#262626"/>
            <path d="M300 205 q-6 6 0 12 q6-6 0-12" fill="#ff8fb3"/>
            {/* Whiskers */}
            <path d="M268 205 h-24" stroke="#222" strokeWidth="2" strokeLinecap="round"/>
            <path d="M268 210 h-26" stroke="#222" strokeWidth="2" strokeLinecap="round"/>
            <path d="M332 205 h24" stroke="#222" strokeWidth="2" strokeLinecap="round"/>
            <path d="M332 210 h26" stroke="#222" strokeWidth="2" strokeLinecap="round"/>
          </g>

          {/* Arms with dumbbells */}
          <g className="arm-left group">
            <rect x="232" y="232" width="20" height="60" rx="10" fill="var(--cat)"/>
            {/* Dumbbell left */}
            <g className="db-left group" transform="translate(226,292)">
              <rect x="-6" y="-5" width="32" height="10" rx="4" fill="#1f1f1f"/>
              <circle cx="-6" cy="0" r="8" fill="#2b2b2b"/>
              <circle cx="26" cy="0" r="8" fill="#2b2b2b"/>
            </g>
          </g>

          <g className="arm-right group">
            <rect x="348" y="232" width="20" height="60" rx="10" fill="var(--cat)"/>
            {/* Dumbbell right */}
            <g className="db-right group" transform="translate(372,292)">
              <rect x="-6" y="-5" width="32" height="10" rx="4" fill="#1f1f1f"/>
              <circle cx="-6" cy="0" r="8" fill="#2b2b2b"/>
              <circle cx="26" cy="0" r="8" fill="#2b2b2b"/>
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
