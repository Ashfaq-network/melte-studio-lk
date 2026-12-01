import { useId } from 'react'

const palettes = {
  blush: { light: '#ffe1ea', deep: '#f6a9c2', wax: '#fbd3df', top: '#ffe8ee', text: '#a34f6d' },
  rose: { light: '#ffd6df', deep: '#ec8aa8', wax: '#f7b7ca', top: '#ffd0dd', text: '#9c4462' },
  cream: { light: '#fff4e5', deep: '#f2d2a9', wax: '#f6e4c8', top: '#fff1dc', text: '#9a7048' },
  lilac: { light: '#eee3ff', deep: '#c9aeea', wax: '#dfcef4', top: '#efe4ff', text: '#77579e' },
  peach: { light: '#ffe8d9', deep: '#f7b994', wax: '#ffd5bd', top: '#ffe9d9', text: '#a76142' },
}

export function JarCandle({
  color = 'blush',
  label = 'Pink Petal',
  sublabel = 'soy wax candle',
  className = '',
  showLabel = true,
}) {
  const uid = useId().replace(/:/g, '')
  const p = palettes[color] || palettes.blush
  const glassId = `glass-${uid}`
  const waxId = `wax-${uid}`
  const flameId = `flame-${uid}`
  const glowId = `glow-${uid}`
  const blurId = `blur-${uid}`

  return (
    <svg
      className={`candle-art ${className}`}
      viewBox="0 0 320 360"
      role="img"
      aria-label={`${label} candle`}
    >
      <defs>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="55%" stopColor={p.light} stopOpacity="0.7" />
          <stop offset="100%" stopColor={p.deep} stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={waxId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.top} />
          <stop offset="100%" stopColor={p.wax} />
        </linearGradient>
        <linearGradient id={flameId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff9d59" />
          <stop offset="55%" stopColor="#ffc46b" />
          <stop offset="100%" stopColor="#fff0b8" />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor="#ffc978" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffc978" stopOpacity="0" />
        </radialGradient>
        <filter id={blurId} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse cx="160" cy="334" rx="94" ry="13" fill={p.text} opacity="0.12" />
      <circle className="flame-glow" cx="160" cy="112" r="54" fill={`url(#${glowId})`} filter={`url(#${blurId})`} />

      <rect x="69" y="112" width="182" height="216" rx="32" fill={`url(#${glassId})`} stroke="#ffffff" strokeWidth="6" />
      <rect x="82" y="146" width="156" height="168" rx="24" fill={`url(#${waxId})`} />
      <ellipse cx="160" cy="147" rx="78" ry="14" fill={p.top} opacity="0.95" />
      <path d="M95 150 Q160 168 225 150" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" />

      <path d="M160 146 L160 120" stroke="#6d5148" strokeWidth="3" strokeLinecap="round" />
      <g className="candle-flame">
        <path
          d="M160 118 C145 106 152 88 160 78 C169 89 176 105 160 118 Z"
          fill={`url(#${flameId})`}
        />
        <path d="M160 113 C154 106 157 97 160 92 C164 98 167 106 160 113 Z" fill="#fff6cf" opacity="0.9" />
      </g>

      <rect x="101" y="220" width="118" height="72" rx="18" fill="#fffaf8" opacity="0.96" />
      <rect x="107" y="226" width="106" height="60" rx="14" fill="none" stroke={p.deep} strokeOpacity="0.45" strokeWidth="1.5" />
      {showLabel && (
        <>
          <text x="160" y="245" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" fill={p.text}>
            Meltè Studio
          </text>
          <text x="160" y="266" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="15" fontWeight="600" fill="#5b3b47">
            {label}
          </text>
          <text x="160" y="279" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="7.5" letterSpacing="1.4" fill="#a4808c">
            {sublabel.toUpperCase()}
          </text>
        </>
      )}
      <path d="M134 302 Q160 292 186 302" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      <rect x="77" y="119" width="166" height="10" rx="5" fill="#ffffff" opacity="0.65" />
    </svg>
  )
}

export function Sparkle({ className = '', size = 28, color = '#f4a7c0' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 2 C22 13 27 18 38 20 C27 22 22 27 20 38 C18 27 13 22 2 20 C13 18 18 13 20 2 Z" fill={color} />
    </svg>
  )
}

export function Flower({ className = '', size = 60, color = '#f8bdd0' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="20"
          rx="11"
          ry="18"
          fill={color}
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="10" fill="#ffe6a7" />
    </svg>
  )
}

export function HeartIcon({ className = '', filled = false }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function StarRow({ rating = 5 }) {
  return (
    <span className="star-row" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < Math.round(rating) ? '#f2a93b' : '#e7d6d9'} aria-hidden="true">
          <path d="m12 2 3 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.9 21l1.2-6.9-5-4.8 6.9-1L12 2Z" />
        </svg>
      ))}
    </span>
  )
}
