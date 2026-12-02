import { useScrollTo } from '../scroll'

function Social({ label }) {
  return <a className="social" href="#" onClick={(e) => e.preventDefault()} aria-label={label}>{label}</a>
}

export default function Footer() {
  const scrollTo = useScrollTo()

  const go = (id) => (event) => {
    event.preventDefault()
    scrollTo(document.getElementById(id))
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo"><span>✦</span> Meltè Studio LK</div>
          <p>Little jars of happiness, hand-poured with love. Made to make your everyday feel a little more magical.</p>
          <div className="socials">
            <Social label="ig" />
            <Social label="fb" />
            <Social label="tt" />
            <Social label="pin" />
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <a href="#shop" onClick={go('shop')}>All candles</a>
          <a href="#shop" onClick={go('shop')}>Bestsellers</a>
          <a href="#shop" onClick={go('shop')}>Gift sets</a>
          <a href="#shop" onClick={go('shop')}>New arrivals</a>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <a href="#story" onClick={go('story')}>Our story</a>
          <a href="#moodboard" onClick={go('moodboard')}>Moodboard</a>
          <a href="#scents" onClick={go('scents')}>Find your scent</a>
          <a href="#reviews" onClick={go('reviews')}>Reviews</a>
          <a href="#contact" onClick={go('contact')}>Contact us</a>
        </div>

        <div className="footer-col footer-contact">
          <h4>Say hello</h4>
          <p><a href="mailto:hello@meltestudio.lk">hello@meltestudio.lk</a></p>
          <p>Mon–Fri, 9am–5pm</p>
          <span className="footer-heart">Made with ♡ in small batches</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Meltè Studio LK</span>
        <span>Privacy · Terms · Shipping</span>
      </div>
    </footer>
  )
}
