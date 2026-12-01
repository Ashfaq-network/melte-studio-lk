import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { JarCandle } from './CandleArt'
import { money, FREE_SHIPPING } from '../utils'

export default function CartDrawer({ open, items, onClose, onQty, onRemove, onCheckout }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  return (
    <AnimatePresence>
      {open && [
          <motion.div
            key="backdrop"
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />,
          <motion.aside
            key="drawer"
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            aria-label="Shopping bag"
          >
            <div className="cart-header">
              <div>
                <span className="section-script">your little bag</span>
                <h2>Shopping bag <span>({items.reduce((n, i) => n + i.qty, 0)})</span></h2>
              </div>
              <button className="cart-close" onClick={onClose} aria-label="Close bag">×</button>
            </div>

            <div className="shipping-progress">
              <p>{remaining > 0 ? <>You're <strong>{money(remaining)}</strong> away from free shipping ♡</> : <>Yay! You've unlocked free shipping ♡</>}</p>
              <div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${progress}%` }} /></div>
            </div>

            <div className="cart-items">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <span>♡</span>
                  <h3>Your bag is feeling lonely</h3>
                  <p>Pick a scent and let the cosy begin.</p>
                  <button className="btn btn-primary" onClick={onClose}>Find my candle</button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div className="cart-item" key={item.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }}>
                    <div className={`cart-item-media media-${item.color}`}>
                      <JarCandle color={item.color} label={item.name} sublabel="soy candle" showLabel={false} />
                    </div>
                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>{item.shortNotes}</p>
                      <div className="qty-row">
                        <div className="qty-control">
                          <button onClick={() => onQty(item.id, -1)} aria-label="Decrease quantity">−</button>
                          <span>{item.qty}</span>
                          <button onClick={() => onQty(item.id, 1)} aria-label="Increase quantity">+</button>
                        </div>
                        <button className="remove-item" onClick={() => onRemove(item.id)}>Remove</button>
                      </div>
                    </div>
                    <span className="cart-item-price">{money(item.price * item.qty)}</span>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-footer">
                <div className="subtotal"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                <p>Taxes and shipping calculated at checkout.</p>
                <motion.button className="checkout-button" onClick={onCheckout} whileTap={{ scale: 0.98 }}>
                  Checkout →
                </motion.button>
              </div>
            )}
          </motion.aside>,
        ]}
    </AnimatePresence>
  )
}
