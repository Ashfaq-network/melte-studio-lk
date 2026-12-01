import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { moods, products } from '../data'
import { JarCandle, Sparkle } from './CandleArt'
import { money } from '../utils'

export default function ScentFinder({ onAdd }) {
  const [activeId, setActiveId] = useState('romantic')
  const activeMood = moods.find((m) => m.id === activeId)
  const match = products.find((p) => p.id === activeMood.productId)

  return (
    <section className="finder-section section" id="scents">
      <div className="finder-card">
        <div className="finder-head">
          <span className="section-script">a little matchmaking</span>
          <h2>What's your mood today?</h2>
          <p>Tap a feeling and we'll find your perfect little scent.</p>
        </div>

        <div className="mood-list" role="tablist" aria-label="Choose your mood">
          {moods.map((mood) => (
            <button
              key={mood.id}
              role="tab"
              aria-selected={activeId === mood.id}
              className={`mood-button${activeId === mood.id ? ' active' : ''}`}
              onClick={() => setActiveId(mood.id)}
            >
              <span className="mood-emoji">{mood.emoji}</span>
              <span>{mood.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={match.id}
            className="match-card"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.32 }}
          >
            <div className={`match-visual media-${match.color}`}>
              <Sparkle className="match-sparkle" size={20} />
              <JarCandle color={match.color} label={match.name} sublabel="your match" />
            </div>
            <div className="match-copy">
              <span className="match-label">your scent is...</span>
              <h3>{match.name}</h3>
              <p>{activeMood.line}</p>
              <span className="match-notes">{match.notes}</span>
              <div className="match-bottom">
                <span className="price">{money(match.price)}</span>
                <button className="btn btn-primary" onClick={() => onAdd(match)}>Add to bag ♡</button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
