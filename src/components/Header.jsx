import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkle } from './CandleArt'

const links = [
  { id: 'shop', label: 'Shop' },
  { id: 'moodboard', label: 'Moodboard' },
  { id: 'story', label: 'Our Story' },
  { id: 'scents', label: 'Find Your Scent' },
  { id: 'reviews', label: 'Reviews' },
]

function BagIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5 8h14l1 12H4L5 8Z" strokeLinejoin="round" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" strokeLinecap="round" />
    </svg>
  )
}

export default function Header({ cartCount, onCartOpen }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="announcement">
        <Sparkle size={13} color="#fff" className="announcement-sparkle" />
        <span>HAND-POURED WITH LOVE</span>
        <span className="announcement-dot">·</span>
        <span>FREE SHIPPING OVER RS. 4,500</span>
        <Sparkle size={13} color="#fff" className="announcement-sparkle" />
      </div>

      <div className="header-inner">
        <button className="mobile-menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
          <span className={menuOpen ? 'bar bar-top open' : 'bar bar-top'} />
          <span className={menuOpen ? 'bar bar-mid open' : 'bar bar-mid'} />
          <span className={menuOpen ? 'bar bar-bot open' : 'bar bar-bot'} />
        </button>

        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <span className="brand-mark">✦</span>
          <span className="brand-text">
            <span className="brand-script">Meltè Studio</span>
            <span className="brand-sub">LK · CANDLE CO.</span>
          </span>
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <button key={link.id} onClick={() => go(link.id)}>{link.label}</button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="text-shop" onClick={() => go('shop')}>Shop now</button>
          <button className="cart-button" onClick={onCartOpen} aria-label={`Open bag, ${cartCount} items`}>
            <BagIcon />
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <button key={link.id} onClick={() => go(link.id)}>{link.label}</button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
