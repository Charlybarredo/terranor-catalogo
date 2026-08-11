import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import styles from './Navbar.module.css'

const TICKER_TEXT = Array.from({ length: 8 }, () =>
  '<strong>TERRANOR</strong> · <em>Negocios Inmobiliarios</em> · '
).join('')

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const transparent = isHome && !scrolled

  return (
    <header className={`${styles.navbar} ${transparent ? styles.transparent : styles.solid} ${open ? styles.menuOpen : ''}`}>
      {/* Ticker */}
      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          <TickerContent />
          <TickerContent />
        </div>
      </div>

      {/* Nav row */}
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <img
            src="/Flecha terranor.png"
            alt=""
            className={styles.logoIcon}
          />
          <div className={styles.logoText}>
            <span className={styles.logoName}>TERRANOR</span>
            <span className={styles.logoSub}>Negocios Inmobiliarios</span>
          </div>
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          <Link to="/" className={styles.navLink}>Inicio</Link>
          <Link to="/propiedades" className={styles.navLink}>Propiedades</Link>
          <Link to="/noticias" className={styles.navLink}>Noticias</Link>
          <a href="#contacto" className={styles.navLink}>Contacto</a>
        </nav>

        <button
          className={styles.burger}
          onClick={() => setOpen(o => !o)}
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function TickerContent() {
  return (
    <span className={styles.tickerItem}>
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i}>
          <strong>TERRANOR</strong>
          <span className={styles.tickerSep}> · </span>
          <em>Negocios Inmobiliarios</em>
          <span className={styles.tickerSep}> · </span>
        </span>
      ))}
    </span>
  )
}
