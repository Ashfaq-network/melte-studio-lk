const scents = ['rose petal', 'vanilla cream', 'peach nectar', 'lavender mist', 'warm amber', 'sugar kiss']

export default function Marquee() {
  const line = [...scents, ...scents, ...scents]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {line.map((scent, i) => (
          <span key={i} className="marquee-item">
            {scent} <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
