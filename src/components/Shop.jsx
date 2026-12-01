import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, products } from '../data'
import { JarCandle, HeartIcon, StarRow } from './CandleArt'
import { money } from '../utils'

function ProductCard({ product, onAdd, onView }) {
  const [loved, setLoved] = useState(false)

  return (
    <motion.article
      layout
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
    >
      <div className={`product-media media-${product.color}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`love-button${loved ? ' loved' : ''}`}
          onClick={() => setLoved((v) => !v)}
          aria-label={loved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <HeartIcon filled={loved} />
        </button>
        <div className="media-halo" />
        <JarCandle color={product.color} label={product.name} sublabel={product.shortNotes} className="product-candle" />
        <button className="quick-view" onClick={() => onView(product)}>Quick view →</button>
      </div>

      <div className="product-info">
        <div className="product-rating">
          <StarRow rating={product.rating} />
          <span>{product.rating.toFixed(1)}</span>
          <span className="product-burn">· {product.burn}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.notes}</p>
        <div className="product-bottom">
          <span className="price">{money(product.price)}</span>
          <motion.button className="add-button" onClick={() => onAdd(product)} whileTap={{ scale: 0.94 }}>
            Add to bag <span aria-hidden="true">+</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Shop({ onAdd, onView }) {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? products : products.filter((p) => p.category === active)

  return (
    <section className="shop-section section" id="shop">
      <div className="section-head">
        <motion.span className="section-script" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          the good stuff
        </motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
          Our little collection
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.14 }}>
          Pick a scent, press play on the cozy. Every candle is poured by hand with 100% natural soy wax.
        </motion.p>
      </div>

      <motion.div className="filter-row" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-pill${active === category ? ' active' : ''}`}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </motion.div>

      <motion.div className="product-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} onView={onView} />
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div className="shop-note" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span>✦</span> All candles are made in small batches. A little patience makes it extra special. <span>✦</span>
      </motion.div>
    </section>
  )
}
