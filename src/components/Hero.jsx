import { motion } from 'framer-motion'
import { JarCandle, Sparkle, Flower, StarRow } from './CandleArt'
import Bow from './Bow'
import { useScrollTo } from '../scroll'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero({ onShop }) {
  const scrollTo = useScrollTo()
  return (
    <section className="hero" id="home">
      <div className="hero-blob hero-blob-one" data-parallax="8" />
      <div className="hero-blob hero-blob-two" data-parallax="-10" />
      <Sparkle className="hero-sparkle one" size={30} />
      <Sparkle className="hero-sparkle two" size={20} color="#f7c9a6" />
      <Sparkle className="hero-sparkle three" size={16} color="#e8a0bd" />

      <div className="hero-inner">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="visible">
          <motion.div className="eyebrow" variants={item}>
            <span className="eyebrow-line" />
            small-batch soy candles <span className="eyebrow-heart">♡</span>
          </motion.div>

          <motion.h1 variants={item}>
            A little glow,
            <span className="hero-script">a lot of love.</span>
          </motion.h1>

          <motion.p className="hero-lead" variants={item}>
            Dreamy scents, soft pink jars, and that cozy feeling you never want to end.
            Hand-poured in tiny batches, just for you.
          </motion.p>

          <motion.div className="hero-buttons" variants={item}>
            <motion.button className="btn btn-primary" onClick={onShop} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              Shop the collection <span aria-hidden="true">→</span>
            </motion.button>
            <motion.button
              className="btn btn-ghost"
              onClick={() => scrollTo(document.getElementById('scents'))}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Find your scent
            </motion.button>
          </motion.div>

          <motion.div className="hero-proof" variants={item}>
            <div className="avatar-stack">
              <span className="avatar avatar-1">M</span>
              <span className="avatar avatar-2">E</span>
              <span className="avatar avatar-3">N</span>
              <span className="avatar avatar-plus">+</span>
            </div>
            <div>
              <StarRow rating={5} />
              <p>Loved by 2,000+ happy homes</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div className="hero-arch">
            <div className="arch-inner" />
            <div className="arch-floor" />
            <JarCandle className="hero-candle" color="blush" label="Pink Petal" sublabel="hand poured" />
          </div>

          <motion.div className="float-badge badge-top" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="badge-icon">✿</span>
            <span><strong>100% soy wax</strong><small>clean + cozy</small></span>
          </motion.div>

          <motion.div className="float-badge badge-bottom" animate={{ y: [0, 9, 0] }} transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="badge-icon">♡</span>
            <span><strong>Made by hand</strong><small>with lots of love</small></span>
          </motion.div>

          <Flower className="hero-flower" size={78} color="#f8c3d5" />
          <Bow className="hero-bow" size={92} color="#f5adc7" />
        </motion.div>
      </div>

      <button className="scroll-cue" onClick={() => scrollTo(document.getElementById('shop'))} aria-label="Scroll to shop">
        <span>scroll to explore</span>
        <span className="scroll-line" />
      </button>
    </section>
  )
}
