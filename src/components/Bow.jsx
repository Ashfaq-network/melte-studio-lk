export default function Bow({ color = '#f4a7c0', size = 80, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.75}
      viewBox="0 0 120 90"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M58 44C44 18 18 12 10 26C3 39 20 53 58 44Z"
        fill={color}
      />
      <path
        d="M62 44C76 18 102 12 110 26C117 39 100 53 62 44Z"
        fill={color}
      />
      <path
        d="M55 47L30 82L47 76L60 51Z"
        fill={color}
        opacity="0.82"
      />
      <path
        d="M65 47L90 82L73 76L60 51Z"
        fill={color}
        opacity="0.82"
      />
      <path
        d="M21 29C30 22 42 27 50 39"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M99 29C90 22 78 27 70 39"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="60" cy="45" r="10" fill="#ffffff" fillOpacity="0.85" />
      <circle cx="60" cy="45" r="5.5" fill={color} />
    </svg>
  )
}
