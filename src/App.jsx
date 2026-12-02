import { useCallback, useEffect, useRef, useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { HashRouter, useLocation, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Moodboard from './components/Moodboard'
import Shop from './components/Shop'
import Values from './components/Values'
import Story from './components/Story'
import ScentFinder from './components/ScentFinder'
import Reviews from './components/Reviews'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ProductModal from './components/ProductModal'
import Checkout from './components/Checkout'
import { products } from './data'
import { useScrollTo } from './scroll'

gsap.registerPlugin(ScrollTrigger)

function StoreApp() {
  const rootRef = useRef(null)
  const toastTimer = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const lenis = useLenis()
  const scrollTo = useScrollTo()
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  const productMatch = location.pathname.match(/^\/product\/([^/]+)$/)
  const activeProduct = productMatch ? products.find((p) => p.id === productMatch[1]) : null
  const checkoutOpen = location.pathname === '/checkout'

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 10
        gsap.fromTo(
          el,
          { yPercent: amount },
          {
            yPercent: -amount,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        )
      })
    }, rootRef)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  useEffect(() => {
    if (!lenis) return
    if (cartOpen || activeProduct || checkoutOpen) {
      lenis.stop()
    } else {
      lenis.start()
    }
    return () => lenis.start()
  }, [lenis, cartOpen, activeProduct, checkoutOpen])

  const showToast = useCallback((message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }, [])

  const addToCart = useCallback((product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      }
      return [...current, { ...product, qty: 1 }]
    })
    showToast(`${product.name} added to your bag ♡`)
  }, [showToast])

  const changeQty = (id, delta) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0))
  }

  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id))

  const openProduct = useCallback((product) => navigate(`/product/${product.id}`), [navigate])
  const closeProduct = useCallback(() => navigate('/'), [navigate])
  const openCheckout = () => {
    setCartOpen(false)
    navigate('/checkout')
  }
  const closeCheckout = useCallback(() => navigate('/'), [navigate])

  const cartCount = cart.reduce((n, item) => n + item.qty, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="candle-site" ref={rootRef}>
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <main>
        <Hero onShop={() => scrollTo(document.getElementById('shop'))} />
        <Marquee />
        <Moodboard />
        <Shop onAdd={addToCart} onView={openProduct} />
        <Values />
        <Story />
        <ScentFinder onAdd={addToCart} />
        <Reviews />
        <Newsletter />
      </main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQty={changeQty}
        onRemove={removeItem}
        onCheckout={openCheckout}
      />

      <ProductModal product={activeProduct} onClose={closeProduct} onAdd={addToCart} />

      <Checkout
        open={checkoutOpen}
        items={cart}
        subtotal={subtotal}
        onClose={closeCheckout}
        onPlaceOrder={() => setCart([])}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 }}>
      <HashRouter>
        <StoreApp />
      </HashRouter>
    </ReactLenis>
  )
}
