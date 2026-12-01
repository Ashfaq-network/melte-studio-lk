import { motion } from 'framer-motion'

const features = [
  {
    icon: 'leaf',
    title: '100% Soy Wax',
    text: 'Clean, natural and kind to little homes.',
  },
  {
    icon: 'heart',
    title: 'Hand-Poured',
    text: 'Every single jar is made with care by hand.',
  },
  {
    icon: 'clock',
    title: 'Long-Lasting',
    text: 'Up to 55 hours of dreamy, cozy glow.',
  },
  {
    icon: 'gift',
    title: 'Gift-Ready',
    text: 'Wrapped in pretty packaging, no effort needed.',
  },
]

function Icon({ name }) {
  if (name === 'leaf') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M26 5C13 6 6 12 6 21c0 3 2 5 5 5 9 0 15-8 15-21Z" strokeLinejoin="round" />
        <path d="M8 24c4-6 9-10 15-13" strokeLinecap="round" />
      </svg>
    )
  }
  if (name === 'heart') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M26 7a6 6 0 0 0-8.5 0L16 8.5 14.5 7A6 6 0 0 0 6 15.5L16 26l10-10.5A6 6 0 0 0 26 7Z" strokeLinejoin="round" />
      </svg>
    )
  }
  if (name === 'clock') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="16" cy="16" r="11" />
        <path d="M16 9v7l5 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="4" y="12" width="24" height="16" rx="2" />
      <path d="M3 12h26M16 12v16M16 12c-5 0-8-1.5-8-4s3-3 5-2c2 1 3 4 3 6ZM16 12c5 0 8-1.5 8-4s-3-3-5-2c-2 1-3 4-3 6Z" strokeLinejoin="round" />
    </svg>
  )
}

export default function Values() {
  return (
    <section className="values-section">
      <div className="values-grid">
        {features.map((feature, i) => (
          <motion.div
            className="value-item"
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <span className="value-icon"><Icon name={feature.icon} /></span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
