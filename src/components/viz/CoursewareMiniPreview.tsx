interface CoursewareMiniPreviewProps {
  coursewareId: string
  domain: 'cs_408' | 'math' | 'politics'
  subject: string
}

export const ENHANCED_MATH_COURSEWARE_IDS = new Set([
  'cw-taylor-approx',
  'cw-double-integral-polar',
  'cw-matrix-eigen',
  'cw-solid-revolution',
])

export default function CoursewareMiniPreview({ coursewareId, domain, subject }: CoursewareMiniPreviewProps) {
  const palette =
    domain === 'politics'
      ? { bg: 'from-rose-500/12 via-amber-500/5 to-transparent', stroke: '#e11d48', accent: '#f59e0b', dot: 'rgba(225,29,72,0.14)' }
      : domain === 'cs_408'
        ? { bg: 'from-sky-500/12 via-indigo-500/5 to-transparent', stroke: '#0284c7', accent: '#6366f1', dot: 'rgba(2,132,199,0.14)' }
        : { bg: 'from-indigo-500/12 via-violet-500/5 to-transparent', stroke: '#4f46e5', accent: '#ec4899', dot: 'rgba(79,70,229,0.14)' }

  const isEnhanced = ENHANCED_MATH_COURSEWARE_IDS.has(coursewareId)

  const renderArtwork = () => {
    switch (coursewareId) {
      case 'cw-taylor-approx':
        return (
          <g>
            <line x1="20" y1="68" x2="260" y2="68" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="140" y1="12" x2="140" y2="86" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
            <rect x="98" y="16" width="84" height="66" rx="6" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeOpacity="0.35" strokeDasharray="3 3" />
            <path d="M 24 72 Q 72 16 140 50 T 256 26" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 24 84 Q 76 18 140 50 T 256 16" fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="5 3" strokeLinecap="round" />
            <circle cx="140" cy="50" r="4" fill="#10b981" />
          </g>
        )
      case 'cw-double-integral-polar':
        return (
          <g>
            <line x1="30" y1="74" x2="250" y2="74" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="90" y1="12" x2="90" y2="86" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="142" cy="48" r="28" fill="#6366f1" fillOpacity="0.12" stroke="#6366f1" strokeWidth="2" />
            <line x1="90" y1="74" x2="188" y2="24" stroke="#ec4899" strokeWidth="2" strokeDasharray="4 2" />
            <circle cx="122" cy="58" r="3.5" fill="#10b981" />
            <circle cx="168" cy="34" r="3.5" fill="#f43f5e" />
            <path d="M 142 47 A 38 38 0 0 1 153 56 L 146 61 A 28 28 0 0 0 137 54 Z" fill="#ec4899" fillOpacity="0.65" />
          </g>
        )
      case 'cw-matrix-eigen':
        return (
          <g>
            <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="1">
              <line x1="65" y1="18" x2="185" y2="82" />
              <line x1="95" y1="12" x2="215" y2="76" />
              <line x1="65" y1="78" x2="205" y2="20" />
              <line x1="90" y1="86" x2="230" y2="28" />
            </g>
            <line x1="62" y1="72" x2="222" y2="26" stroke="#ec4899" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="112" y1="16" x2="176" y2="84" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="140" cy="49" r="3.5" fill="#6366f1" />
            <circle cx="195" cy="34" r="4" fill="#ec4899" />
            <circle cx="162" cy="70" r="4" fill="#10b981" />
          </g>
        )
      case 'cw-solid-revolution':
        return (
          <g>
            <line x1="36" y1="49" x2="246" y2="49" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" />
            <path d="M 60 49 Q 120 14 218 22 L 218 76 Q 120 84 60 49 Z" fill="#0ea5e9" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.8" />
            <ellipse cx="136" cy="49" rx="10" ry="26" fill="#ec4899" fillOpacity="0.25" stroke="#ec4899" strokeWidth="1.8" />
            <ellipse cx="182" cy="49" rx="11" ry="29" fill="none" stroke="#10b981" strokeWidth="1.6" strokeDasharray="3 2" />
            <ellipse cx="218" cy="49" rx="9" ry="27" fill="none" stroke="#0284c7" strokeWidth="1.8" />
          </g>
        )
      case 'cw-avl-tree':
      case 'cw-huffman-tree':
        return (
          <g>
            <line x1="140" y1="22" x2="96" y2="48" stroke="#6366f1" strokeWidth="1.8" />
            <line x1="140" y1="22" x2="184" y2="48" stroke="#6366f1" strokeWidth="1.8" />
            <line x1="96" y1="48" x2="72" y2="74" stroke="#0284c7" strokeWidth="1.6" />
            <line x1="96" y1="48" x2="120" y2="74" stroke="#0284c7" strokeWidth="1.6" />
            <circle cx="140" cy="22" r="10" fill="#6366f1" />
            <circle cx="96" cy="48" r="9" fill="#0284c7" />
            <circle cx="184" cy="48" r="9" fill="#10b981" />
            <circle cx="72" cy="74" r="7" fill="#38bdf8" />
            <circle cx="120" cy="74" r="7" fill="#f59e0b" />
          </g>
        )
      case 'cw-tcp-congestion':
      case 'cw-tcp-handshake':
      case 'cw-csma-cd':
        return (
          <g>
            <polyline points="28,74 66,68 96,52 122,22 128,54 166,40 198,26 204,50 250,30" fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="28" y1="44" x2="250" y2="44" stroke="#f43f5e" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx="122" cy="22" r="4" fill="#f43f5e" />
            <circle cx="198" cy="26" r="4" fill="#f59e0b" />
          </g>
        )
      default:
        return domain === 'politics' ? (
          <g>
            <line x1="30" y1="54" x2="250" y2="54" stroke={palette.stroke} strokeWidth="2" />
            {[56, 108, 160, 212].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="54" r={i === 2 ? 7 : 5} fill={i === 2 ? palette.accent : palette.stroke} />
                <rect x={cx - 16} y={i % 2 === 0 ? 22 : 66} width="32" height="14" rx="4" fill={palette.stroke} fillOpacity="0.16" />
              </g>
            ))}
          </g>
        ) : domain === 'cs_408' ? (
          <g>
            {[0, 1, 2, 3].map(i => (
              <rect key={i} x={38 + i * 52} y={24 + (i % 2) * 16} width="42" height="22" rx="5" fill={i === 1 ? palette.accent : palette.stroke} fillOpacity="0.24" stroke={i === 1 ? palette.accent : palette.stroke} strokeWidth="1.5" />
            ))}
            <path d="M 62 72 L 106 72 L 154 72 L 210 72" stroke={palette.stroke} strokeWidth="2" strokeDasharray="5 4" />
          </g>
        ) : (
          <g>
            <line x1="28" y1="68" x2="252" y2="68" stroke="currentColor" strokeOpacity="0.22" />
            <path d="M 30 70 C 80 12, 160 88, 250 22" fill="none" stroke={palette.stroke} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="136" cy="48" r="4" fill={palette.accent} />
          </g>
        )
    }
  }

  return (
    <div
      className={`relative h-[94px] w-full rounded-xl overflow-hidden border border-slate-200/70 dark:border-white/10 bg-gradient-to-br ${palette.bg} bg-slate-50/80 dark:bg-zinc-900/80 mb-3.5`}
      style={{
        backgroundImage: `radial-gradient(${palette.dot} 1px, transparent 1px)`,
        backgroundSize: '14px 14px',
      }}
    >
      <svg
        viewBox="0 0 280 94"
        className="w-full h-full text-slate-600 dark:text-zinc-300 transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transform-none"
        aria-hidden="true"
      >
        {renderArtwork()}
      </svg>

      {isEnhanced && (
        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white shadow-xs tracking-wide">
          真题实战 + 即场自测
        </span>
      )}

      <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold tracking-wider text-slate-500/90 dark:text-zinc-400 bg-white/80 dark:bg-zinc-900/80 px-1.5 py-0.5 rounded backdrop-blur-xs">
        {subject}
      </span>
    </div>
  )
}
