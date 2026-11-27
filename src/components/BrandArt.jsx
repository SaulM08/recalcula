// Crisp VocaTest-inspired brand logo & editorial mint/lime/forest-green vector illustrations

export function RecalculaMonogram({ className = 'h-11 w-11' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Lime route-recalculate curve + arrow */}
      <path
        d="M12 44C12 24 22 14 40 14H48"
        stroke="#84cc16"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M41 7L51 14L41 21"
        stroke="#84cc16"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Deep forest-green R stem & loop */}
      <path
        d="M24 24V52"
        stroke="#14532d"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M24 27H36C41.5 27 45 30.2 45 35C45 39.8 41.5 43 36 43H24"
        stroke="#14532d"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 43L46 52"
        stroke="#14532d"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RecalculaWordmark({ className = 'h-16 sm:h-24 w-auto' }) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg viewBox="0 0 430 96" fill="none" className="h-full w-auto" role="img" aria-label="Recalcula">
        {/* GPS recalculating arrow sweeping into the R */}
        <path
          d="M14 66C14 34 30 16 64 16H78"
          stroke="#84cc16"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M66 6L82 16L66 26"
          stroke="#84cc16"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* "Recal" in bright lime, "cula" in deep forest green (mirroring VocaTest two-tone wordmark) */}
        <text
          x="36"
          y="76"
          fontFamily="Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"
          fontSize="68"
          fontWeight="800"
          letterSpacing="-2.5"
        >
          <tspan fill="#65a30d">Recal</tspan>
          <tspan fill="#14532d">cula</tspan>
        </text>
      </svg>
    </div>
  );
}

export function SparkleIcon({ className = 'h-5 w-5 text-lime-600' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
    </svg>
  );
}

export function InfoCircleIcon({ className = 'h-6 w-6' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-green-800 text-xs font-extrabold text-green-800 ${className}`}
      aria-hidden="true"
    >
      i
    </span>
  );
}

// 4 minimalist editorial illustrations in VocaTest's exact mint-green/lime/forest-green flat vector palette
export function PillarIllustration({ variant }) {
  if (variant === 'test') {
    return (
      <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#dcfce7" />
        {/* Soft abstract blobs like VocaTest card 1 */}
        <ellipse cx="72" cy="60" rx="28" ry="18" fill="#14532d" opacity="0.88" />
        <ellipse cx="258" cy="186" rx="34" ry="20" fill="#14532d" opacity="0.85" />
        <circle cx="250" cy="52" r="14" fill="#84cc16" opacity="0.55" />
        {/* Mirror / self-reflection card */}
        <rect x="78" y="34" width="164" height="172" rx="16" fill="#ffffff" stroke="#14532d" strokeWidth="2.5" />
        <circle cx="160" cy="84" r="24" fill="#bbf7d0" stroke="#14532d" strokeWidth="2.5" />
        {/* Compass / route arrow inside badge */}
        <path d="M150 92L160 72L170 92L160 87L150 92Z" fill="#65a30d" stroke="#14532d" strokeWidth="1.5" />
        {/* Likert bars */}
        <rect x="102" y="124" width="116" height="14" rx="7" fill="#dcfce7" />
        <rect x="102" y="124" width="88" height="14" rx="7" fill="#84cc16" />
        <rect x="102" y="148" width="116" height="14" rx="7" fill="#dcfce7" />
        <rect x="102" y="148" width="64" height="14" rx="7" fill="#14532d" />
        <rect x="102" y="172" width="116" height="14" rx="7" fill="#dcfce7" />
        <rect x="102" y="172" width="98" height="14" rx="7" fill="#65a30d" />
      </svg>
    );
  }

  if (variant === 'explore') {
    return (
      <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#dcfce7" />
        {/* Background career cards like VocaTest card 2 */}
        <rect x="44" y="42" width="94" height="122" rx="10" fill="#ffffff" stroke="#15803d" strokeWidth="2" />
        <rect x="58" y="60" width="52" height="8" rx="4" fill="#84cc16" />
        <rect x="58" y="76" width="66" height="6" rx="3" fill="#bbf7d0" />
        <rect x="58" y="88" width="48" height="6" rx="3" fill="#bbf7d0" />
        <rect x="58" y="108" width="66" height="36" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />

        <rect x="166" y="34" width="106" height="132" rx="10" fill="#ffffff" stroke="#15803d" strokeWidth="2" />
        <rect x="182" y="52" width="60" height="8" rx="4" fill="#14532d" />
        <rect x="182" y="68" width="74" height="6" rx="3" fill="#bbf7d0" />
        <circle cx="218" cy="116" r="24" fill="#dcfce7" stroke="#65a30d" strokeWidth="4" />
        <path d="M218 92A24 24 0 0 1 242 116" stroke="#14532d" strokeWidth="4" strokeLinecap="round" />

        {/* Magnifying glass */}
        <circle cx="144" cy="128" r="44" fill="#f0fdf4" fillOpacity="0.88" stroke="#14532d" strokeWidth="5" />
        <path d="M124 128L138 142L166 114" stroke="#65a30d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="176" y1="160" x2="212" y2="196" stroke="#14532d" strokeWidth="9" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'simulator') {
    return (
      <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#dcfce7" />
        {/* Two curricula exchanging convalidated courses */}
        <rect x="34" y="42" width="104" height="156" rx="12" fill="#ffffff" stroke="#14532d" strokeWidth="2.5" />
        <rect x="182" y="42" width="104" height="156" rx="12" fill="#ffffff" stroke="#14532d" strokeWidth="2.5" />

        {/* Left checklist items */}
        <rect x="48" y="62" width="16" height="16" rx="4" fill="#65a30d" />
        <path d="M52 70L55 73L60 67" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <rect x="70" y="66" width="54" height="8" rx="4" fill="#14532d" />

        <rect x="48" y="92" width="16" height="16" rx="4" fill="#65a30d" />
        <path d="M52 100L55 103L60 97" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <rect x="70" y="96" width="46" height="8" rx="4" fill="#14532d" />

        <rect x="48" y="122" width="16" height="16" rx="4" fill="#84cc16" />
        <path d="M52 130L55 133L60 127" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <rect x="70" y="126" width="52" height="8" rx="4" fill="#525252" />

        <rect x="48" y="152" width="16" height="16" rx="4" fill="#e5e5e5" />
        <rect x="70" y="156" width="42" height="8" rx="4" fill="#a3a3a3" />

        {/* Transfer arrow badge in center */}
        <circle cx="160" cy="116" r="22" fill="#14532d" />
        <path d="M150 116H170M163 109L170 116L163 123" stroke="#a3e635" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Right rescued courses */}
        <rect x="196" y="62" width="76" height="22" rx="6" fill="#dcfce7" stroke="#84cc16" strokeWidth="1.5" />
        <rect x="206" y="70" width="48" height="6" rx="3" fill="#15803d" />

        <rect x="196" y="94" width="76" height="22" rx="6" fill="#dcfce7" stroke="#84cc16" strokeWidth="1.5" />
        <rect x="206" y="102" width="54" height="6" rx="3" fill="#15803d" />

        <rect x="196" y="126" width="76" height="22" rx="6" fill="#dcfce7" stroke="#84cc16" strokeWidth="1.5" />
        <rect x="206" y="134" width="44" height="6" rx="3" fill="#15803d" />

        <rect x="196" y="160" width="76" height="24" rx="6" fill="#65a30d" />
        <text x="234" y="176" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          -1.5 ciclos
        </text>
      </svg>
    );
  }

  // compare
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" fill="#dcfce7" />
      {/* Balance / side-by-side comparison card */}
      <rect x="40" y="38" width="240" height="164" rx="14" fill="#ffffff" stroke="#14532d" strokeWidth="2.5" />
      {/* Header strip */}
      <rect x="40" y="38" width="240" height="36" rx="12" fill="#14532d" />
      <rect x="40" y="62" width="240" height="12" fill="#14532d" />
      <circle cx="62" cy="56" r="5" fill="#a3e635" />
      <rect x="76" y="52" width="92" height="8" rx="4" fill="#ffffff" opacity="0.9" />

      {/* Left column: Continuar */}
      <rect x="56" y="88" width="96" height="96" rx="8" fill="#f5f5f5" stroke="#d4d4d4" strokeWidth="1.5" />
      <rect x="68" y="102" width="52" height="7" rx="3.5" fill="#737373" />
      <rect x="68" y="122" width="72" height="12" rx="6" fill="#d4d4d4" />
      <rect x="68" y="144" width="56" height="12" rx="6" fill="#a3a3a3" />

      {/* Right column: Recalcular */}
      <rect x="168" y="88" width="96" height="96" rx="8" fill="#f0fdf4" stroke="#65a30d" strokeWidth="2" />
      <rect x="180" y="102" width="58" height="7" rx="3.5" fill="#14532d" />
      <rect x="180" y="122" width="72" height="12" rx="6" fill="#84cc16" />
      <rect x="180" y="144" width="64" height="12" rx="6" fill="#15803d" />
      <circle cx="248" cy="104" r="8" fill="#65a30d" />
      <path d="M244 104L247 107L252 101" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
