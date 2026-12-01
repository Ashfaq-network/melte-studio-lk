import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { money, FREE_SHIPPING } from '../utils'

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postal: '',
  note: '',
}

export default function Checkout({ open, items, subtotal, onClose, onPlaceOrder }) {
  const [form, setForm] = useState(emptyForm)
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('cod')
  const [placed, setPlaced] = useState(null)

  useEffect(() => {
    if (!open) setPlaced(null)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const standardCost = subtotal >= FREE_SHIPPING ? 0 : 350
  const shipping = delivery === 'express' ? 650 : standardCost
  const total = subtotal + shipping

  const update = (e) => setForm((current) => ({ ...current, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const order = {
      id: `MLT-${Date.now().toString().slice(-6)}`,
      total,
      email: form.email,
      items: [...items],
    }
    setPlaced(order)
    onPlaceOrder()
  }

  return (
    <AnimatePresence>
      {open && [
        <motion.div
          key="checkout-backdrop"
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />,
        <motion.div
          key="checkout-dialog"
          className="checkout-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
          initial={{ opacity: 0, x: '-50%', y: '-46%' }}
          animate={{ opacity: 1, x: '-50%', y: '-50%' }}
          exit={{ opacity: 0, x: '-50%', y: '-47%' }}
          transition={{ duration: 0.32 }}
        >
          <button className="modal-close" onClick={onClose} aria-label="Close checkout">×</button>

          {placed ? (
            <div className="order-success">
              <motion.div
                className="success-icon"
                initial={{ scale: 0.4, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              >
                ♡
              </motion.div>
              <span className="section-script">yay, it's on its way</span>
              <h2>Thank you, {form.fullName.split(' ')[0] || 'friend'}!</h2>
              <p>Your order has been placed. We'll send a little confirmation to <strong>{placed.email}</strong>.</p>
              <div className="success-card">
                <div><span>Order number</span><strong>{placed.id}</strong></div>
                <div><span>Items</span><strong>{placed.items.reduce((n, i) => n + i.qty, 0)} candles</strong></div>
                <div><span>Total</span><strong>{money(placed.total)}</strong></div>
              </div>
              <p className="success-note">This is a preview checkout — no payment was taken.</p>
              <button className="btn btn-primary" onClick={onClose}>Continue shopping →</button>
            </div>
          ) : items.length === 0 ? (
            <div className="order-success">
              <span className="section-script">oops</span>
              <h2>Your bag is empty</h2>
              <p>Add a candle or two before heading to checkout.</p>
              <button className="btn btn-primary" onClick={onClose}>Back to the shop</button>
            </div>
          ) : (
            <div className="checkout-layout">
              <form className="checkout-form" onSubmit={submit}>
                <span className="section-script">almost there</span>
                <h2>Checkout</h2>

                <h3>Delivery details</h3>
                <div className="form-grid">
                  <label className="field full">
                    <span>Full name</span>
                    <input name="fullName" value={form.fullName} onChange={update} placeholder="Your name" required />
                  </label>
                  <label className="field">
                    <span>Email</span>
                    <input type="email" name="email" value={form.email} onChange={update} placeholder="you@email.com" required />
                  </label>
                  <label className="field">
                    <span>Phone</span>
                    <input type="tel" name="phone" value={form.phone} onChange={update} placeholder="07X XXX XXXX" required />
                  </label>
                  <label className="field full">
                    <span>Address</span>
                    <input name="address" value={form.address} onChange={update} placeholder="Street address" required />
                  </label>
                  <label className="field">
                    <span>City</span>
                    <input name="city" value={form.city} onChange={update} placeholder="Colombo" required />
                  </label>
                  <label className="field">
                    <span>Postal code</span>
                    <input name="postal" value={form.postal} onChange={update} placeholder="00100" required />
                  </label>
                  <label className="field full">
                    <span>Note for us <small>(optional)</small></span>
                    <textarea name="note" value={form.note} onChange={update} rows="2" placeholder="Gift message, delivery notes..." />
                  </label>
                </div>

                <h3>Delivery method</h3>
                <div className="option-list">
                  <button type="button" className={`checkout-option${delivery === 'standard' ? ' active' : ''}`} onClick={() => setDelivery('standard')}>
                    <span className="option-radio" />
                    <span><strong>Standard delivery</strong><small>3–5 working days · islandwide</small></span>
                    <b>{standardCost === 0 ? 'FREE' : money(standardCost)}</b>
                  </button>
                  <button type="button" className={`checkout-option${delivery === 'express' ? ' active' : ''}`} onClick={() => setDelivery('express')}>
                    <span className="option-radio" />
                    <span><strong>Express delivery</strong><small>1–2 working days · Colombo</small></span>
                    <b>{money(650)}</b>
                  </button>
                </div>

                <h3>Payment method</h3>
                <div className="option-list">
                  <button type="button" className={`checkout-option${payment === 'cod' ? ' active' : ''}`} onClick={() => setPayment('cod')}>
                    <span className="option-radio" />
                    <span><strong>Cash on delivery</strong><small>Pay when your candles arrive</small></span>
                  </button>
                  <button type="button" className={`checkout-option${payment === 'card' ? ' active' : ''}`} onClick={() => setPayment('card')}>
                    <span className="option-radio" />
                    <span><strong>Card on delivery</strong><small>Pay by card at your doorstep</small></span>
                  </button>
                  <button type="button" className={`checkout-option${payment === 'bank' ? ' active' : ''}`} onClick={() => setPayment('bank')}>
                    <span className="option-radio" />
                    <span><strong>Bank transfer</strong><small>We'll send you our details after ordering</small></span>
                  </button>
                </div>

                <motion.button className="place-order" type="submit" whileTap={{ scale: 0.98 }}>
                  Place order · {money(total)} →
                </motion.button>
                <p className="checkout-fineprint">Preview storefront — no real payment is processed.</p>
              </form>

              <aside className="checkout-summary">
                <span className="section-script">your order</span>
                <h3>{items.reduce((n, i) => n + i.qty, 0)} little jars</h3>
                <div className="summary-items">
                  {items.map((item) => (
                    <div className="summary-item" key={item.id}>
                      <span className={`summary-dot dot-${item.color}`} />
                      <span><strong>{item.name}</strong><small>Qty {item.qty}</small></span>
                      <b>{money(item.price * item.qty)}</b>
                    </div>
                  ))}
                </div>
                <div className="summary-lines">
                  <div><span>Subtotal</span><span>{money(subtotal)}</span></div>
                  <div><span>Delivery</span><span>{shipping === 0 ? 'FREE' : money(shipping)}</span></div>
                  <div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div>
                </div>
                <p className="summary-note">♡ Hand-poured fresh for your order</p>
              </aside>
            </div>
          )}
        </motion.div>,
      ]}
    </AnimatePresence>
  )
}
