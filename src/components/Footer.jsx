import { Link } from 'react-router-dom'
import { MapPin, Phone, AtSign } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} id="contacto">
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <img
              src="/Terranor-removebg-preview.png"
              alt="Terranor Negocios Inmobiliarios"
              className={styles.logoImg}
            />
          </div>
          <p className={styles.tagline}>
            Villa María y la región.<br />
            Propiedades con criterio.
          </p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navegación</h4>
          <nav className={styles.links}>
            <Link to="/">Inicio</Link>
            <Link to="/propiedades">Propiedades</Link>
            <Link to="/propiedades?operacion=Venta">En Venta</Link>
            <Link to="/propiedades?operacion=Alquiler">En Alquiler</Link>
          </nav>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contacto</h4>
          <ul className={styles.contactList}>
            <li><MapPin size={14} /><span>Bartolomé Mitre 342, Villa María, Córdoba</span></li>
            <li><Phone size={14} /><a href="https://wa.me/5493534440190" target="_blank" rel="noopener">+54 353 444 0190</a></li>
            <li><AtSign size={14} /><a href="https://instagram.com/terranor.cb" target="_blank" rel="noopener">@terranor.cb</a></li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {new Date().getFullYear()} Terranor Negocios Inmobiliarios. Todos los derechos reservados.</p>
        <p className={styles.legal}>MP 04-5210 · Colegio de Corredores Inmobiliarios de Córdoba</p>
      </div>
    </footer>
  )
}
