import { motion } from 'framer-motion'
import { JarCandle, Sparkle, Flower } from './CandleArt'
import { useScrollTo } from '../scroll'

export default function Story() {
  const scrollTo = useScrollTo()
  return (
    <section className="story-section section" id="story">
      <div className="story-inner">
        <motion.div
          className="story-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <div className="story-frame" data-parallax="7">
            <div className="story-frame-bg" />
            <JarCandle color="rose" label="Sugar Kiss" sublabel="made with love" className="story-candle-one" />
          </div>
          <div className="story-frame small" data-parallax="-9">
            <div className="story-frame-bg small-bg" />
            <JarCandle color="cream" label="Cozy" sublabel="slow mornings" className="story-candle-two" />
          </div>
          <Flower className="story-flower" size={72} color="#f7b9ce" />
          <Sparkle className="story-sparkle" size={24} color="#f2b8cd" />
          <div className="story-stamp">
            <span>made with</span>
            <strong>♡</strong>
            <span>since 2021</span>
          </div>
        </motion.div>

        <motion.div
          className="story-copy"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="section-script">our little story</span>
          <h2>Made slowly,<br />poured with love.</h2>
          <p>
            It all started at our kitchen table with one wax warmer, a handful of jars and a
            very strong love of nice smells. Today, every candle is still poured by hand in
            small batches — never rushed, always made with care.
          </p>
          <p>
            We believe the little things matter: the first light of a candle, the scent that
            takes you home, the feeling of doing something just for you.
          </p>
          <div className="story-stats">
            <div><strong>2,500+</strong><span>happy homes</span></div>
            <div><strong>12</strong><span>dreamy scents</span></div>
            <div><strong>5★</strong><span>average rating</span></div>
          </div>
          <button className="btn btn-primary" onClick={() => scrollTo(document.getElementById('shop'))}>
            Explore the collection
          </button>
        </motion.div>
      </div>
    </section>
  )
}
