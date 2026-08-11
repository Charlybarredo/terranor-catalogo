import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useProperties } from '../hooks/useProperties'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import PropertyCard from '../components/PropertyCard'
import { WA_URL } from '../utils/format'
import styles from './Home.module.css'

export default function Home() {
  const { data: properties = [], isLoading } = useProperties()
  const featured = properties.filter(p => p.destacada).slice(0, 3)
  const { ref: sectionRef, visible: sectionVisible } = useScrollAnimation()

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <p className={`${styles.heroEyebrow} animate-fade-up`}>
            Villa María · Córdoba · Región
          </p>
          <h1 className={`${styles.heroTitle} serif animate-fade-up delay-1`}>
            No vendemos propiedades.<br />
            <em>Acompañamos decisiones.</em>
          </h1>
          <p className={`${styles.heroSub} animate-fade-up delay-2`}>
            Propiedades urbanas y rurales en Villa María y la región.<br className={styles.brDesktop} />
            Tu inversión, bien asesorada.
          </p>
          <div className={`${styles.heroCta} animate-fade-up delay-3`}>
            <Link to="/propiedades" className={styles.btnPrimary}>
              Ver propiedades <ArrowRight size={16} />
            </Link>
            <a href="#contacto" className={styles.btnSecondary}>
              Contactarnos
            </a>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span />
        </div>
      </section>

      {/* Featured Properties */}
      <section className={styles.section}>
        <div className="container">
          <div
            ref={sectionRef}
            className={`${styles.sectionHead} ${sectionVisible ? 'animate-fade-up' : ''}`}
          >
            <h2 className="serif">Propiedades destacadas</h2>
            <p className={styles.sectionDesc}>
              Una selección de oportunidades en Villa María y la región.
            </p>
          </div>

          {isLoading ? (
            <div className={styles.grid}>
              {[1,2,3].map(i => (
                <div key={i} className={styles.cardSkeleton}>
                  <div className={`skeleton ${styles.skImgWrap}`} />
                  <div className={styles.skBody}>
                    <div className="skeleton" style={{ height: 12, width: '60%' }} />
                    <div className="skeleton" style={{ height: 20, width: '90%', marginTop: 8 }} />
                    <div className="skeleton" style={{ height: 14, width: '40%', marginTop: 12 }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.grid}>
              {featured.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
            </div>
          )}

          <div className={styles.sectionCta}>
            <Link to="/propiedades" className={styles.btnOutline}>
              Ver todas las propiedades <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <div className={styles.ctaBannerInner}>
            <div>
              <h2 className="serif">¿Tenés una propiedad para vender?</h2>
              <p>Conocé el potencial real de tu propiedad. Te acompañamos en cada etapa, desde la valuación hasta el cierre.</p>
            </div>
            <a
              href={`${WA_URL}?text=Hola! Quiero vender mi propiedad y me gustaría conocer su potencial.`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimaryLight}
            >
              Quiero vender mi propiedad <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
