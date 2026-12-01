import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkle } from './CandleArt'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <section className="newsletter-section" id="contact">
      <div className="newsletter-inner">
        <Sparkle className="newsletter-sparkle left" size={26} color="#fff" />
        <Sparkle className="newsletter-sparkle right" size={18} color="#fff" />
        <span className="newsletter-script">stay in the glow</span>
        <h2>A little mail, a lot of cosy.</h2>
        <p>Join our candle club for new scents, little stories and 10% off your first order.</p>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              className="newsletter-success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <span>♡</span> You're in! Check your inbox for a little something sweet.
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="newsletter-form"
              onSubmit={submit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <motion.button className="newsletter-button" type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                Sign me up →
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
        <small>No spam, just pretty things. Unsubscribe anytime.</small>
      </div>
    </section>
  )
}
