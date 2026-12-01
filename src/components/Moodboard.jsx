import { motion } from 'framer-motion'
import { JarCandle, Flower, Sparkle } from './CandleArt'
import Bow from './Bow'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const tile = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const swatches = [
  { name: 'Blush', color: '#f8bdd0' },
  { name: 'Rose', color: '#ec8aa8' },
  { name: 'Lilac', color: '#d8c2ef' },
  { name: 'Cream', color: '#fff1dc' },
  { name: 'Butter', color: '#ffe6a7' },
]

export default function Moodboard() {
  return (
    <section className="moodboard-section section" id="moodboard">
      <div className="section-head">
        <motion.span className="section-script" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          the look &amp; feel
        </motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
          Pastels, grids &amp; bows ♡
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.14 }}>
          A little peek at the soft, sweet world behind Meltè Studio LK — pretty grids,
          blush pinks, ribbons and all the tiny details.
        </motion.p>
      </div>

      <motion.div className="mood-grid" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
        <motion.div className="mood-tile tile-bow" variants={tile} whileHover={{ y: -6 }}>
          <Bow className="big-bow" size={210} color="#f3a6c1" />
          <Sparkle className="tile-sparkle one" size={22} color="#ffffff" />
          <Sparkle className="tile-sparkle two" size={16} color="#ffe9a8" />
          <h3>Bows on bows</h3>
          <p>Every little jar gets a hand-tied bow.</p>
        </motion.div>

        <motion.div className="mood-tile tile-candle" variants={tile} whileHover={{ y: -6 }}>
          <span className="tile-script">pastel pretty</span>
          <JarCandle color="blush" label="Pink Petal" sublabel="soft & sweet" className="mood-candle" />
        </motion.div>

        <motion.div className="mood-tile tile-swatches" variants={tile} whileHover={{ y: -6 }}>
          <h3>The pink palette</h3>
          <div className="swatch-row">
            {swatches.map((swatch) => (
              <div className="swatch" key={swatch.name}>
                <span style={{ background: swatch.color }} />
                <small>{swatch.name}</small>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="mood-tile tile-ribbon" variants={tile} whileHover={{ y: -6 }}>
          <div className="ribbon-strip" />
          <Bow size={62} color="#e986ab" />
          <span>Ribbon details</span>
        </motion.div>

        <motion.div className="mood-tile tile-note" variants={tile} whileHover={{ y: -6 }}>
          <span className="note-heart">♡</span>
          <span className="tile-script">little love notes</span>
          <p>Tucked into every order, just because.</p>
        </motion.div>

        <motion.div className="mood-tile tile-flowers" variants={tile} whileHover={{ y: -6 }}>
          <Flower size={76} color="#f6bdd2" />
          <Flower size={54} color="#e3cdf5" />
          <Flower size={42} color="#ffe0b4" />
          <span>Floral touches</span>
        </motion.div>

        <motion.div className="mood-tile tile-gift" variants={tile} whileHover={{ y: -6 }}>
          <span className="tile-script">gift-ready</span>
          <div className="gift-candles">
            <JarCandle color="rose" label="Sugar" sublabel="mini" showLabel={false} />
            <JarCandle color="lilac" label="Fresh" sublabel="mini" showLabel={false} />
            <JarCandle color="cream" label="Cozy" sublabel="mini" showLabel={false} />
          </div>
        </motion.div>

        <motion.div className="mood-tile tile-stamp" variants={tile} whileHover={{ y: -6 }}>
          <span className="stamp-heart">♡</span>
          <span>made with love</span>
        </motion.div>
      </motion.div>
    </section>
  )
}
