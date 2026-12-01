import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { JarCandle, StarRow, Flower } from './CandleArt'
import { money, FREE_SHIPPING } from '../utils'

export default function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1)

  useEffect(() => setQty(1), [product?.id])

  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && [
        <motion.div
          key="product-backdrop"
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />,
        <motion.div
          key="product-dialog"
          className="product-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
          initial={{ opacity: 0, x: '-50%', y: '-44%', scale: 0.97 }}
          animate={{ opacity: 1, x: '-50%', y: '-50%', scale: 1 }}
          exit={{ opacity: 0, x: '-50%', y: '-46%', scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          <button className="modal-close" onClick={onClose} aria-label="Close product details">×</button>

          <div className={`product-modal-media media-${product.color}`}>
            {product.badge && <span className="product-badge">{product.badge}</span>}
            <div className="media-halo" />
            <JarCandle color={product.color} label={product.name} sublabel="hand poured" className="modal-candle" />
            <Flower className="modal-flower" size={58} color="#f8cad9" />
          </div>

          <div className="product-modal-copy">
            <span className="section-script">meet your new favourite</span>
            <h2>{product.name}</h2>
            <div className="modal-rating">
              <StarRow rating={product.rating} />
              <span>{product.rating.toFixed(1)} · {product.burn} burn time</span>
            </div>
            <div className="modal-price">{money(product.price)}</div>
            <p className="modal-description">
              A soft, beautiful scent poured into a reusable glass jar. Made with natural soy wax
              and a cotton wick for a clean, even glow. Perfect for slow mornings, bubble baths and
              little moments just for you.
            </p>

            <div className="notes-label">Scent notes</div>
            <div className="notes-list">
              {product.notes.split(' · ').map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>

            <div className="product-specs">
              <div><span>Wax</span><strong>100% natural soy</strong></div>
              <div><span>Wick</span><strong>Cotton, lead-free</strong></div>
              <div><span>Size</span><strong>220g / {product.burn}</strong></div>
              <div><span>Made</span><strong>Hand-poured in LK</strong></div>
            </div>

            <div className="modal-actions">
              <div className="modal-qty">
                <button onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Decrease quantity">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty((n) => n + 1)} aria-label="Increase quantity">+</button>
              </div>
              <motion.button
                className="btn btn-primary modal-add"
                onClick={() => {
                  for (let i = 0; i < qty; i += 1) onAdd(product)
                  onClose()
                }}
                whileTap={{ scale: 0.97 }}
              >
                Add {qty} to bag · {money(product.price * qty)}
              </motion.button>
            </div>
            <p className="modal-footnote">♡ Free delivery on orders over {money(FREE_SHIPPING)}</p>
          </div>
        </motion.div>,
      ]}
    </AnimatePresence>
  )
}
