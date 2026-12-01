import { motion } from 'framer-motion'
import { reviews } from '../data'
import { StarRow, Flower } from './CandleArt'

export default function Reviews() {
  return (
    <section className="reviews-section section" id="reviews">
      <div className="section-head">
        <motion.span className="section-script" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          sweet words
        </motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
          Our favourite people say...
        </motion.h2>
      </div>

      <div className="reviews-grid">
        {reviews.map((review, i) => (
          <motion.article
            className="review-card"
            key={review.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <StarRow rating={review.rating} />
            <p>“{review.text}”</p>
            <div className="review-author">
              <span className={`review-avatar avatar-${review.color}`}>{review.initials}</span>
              <span><strong>{review.name}</strong><small>Verified candle lover ♡</small></span>
            </div>
            <Flower className="review-flower" size={42} color="#f9d7e3" />
          </motion.article>
        ))}
      </div>
    </section>
  )
}
