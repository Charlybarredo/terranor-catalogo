import { Link } from 'react-router-dom'
import { MapPin, Maximize2, Bed, Bath, Car } from 'lucide-react'
import { formatArea, WA_URL } from '../utils/format'
import styles from './PropertyCard.module.css'

export default function PropertyCard({ property, index = 0 }) {
  const {
    id, titulo, tipo, operacion,
    ciudad, provincia, superficie_cubierta, superficie_total,
    dormitorios, banos, cocheras, imagen_principal,
    destacada, etiqueta,
  } = property

  const area = superficie_cubierta || superficie_total

  // etiqueta puede ser texto libre o separado por comas
  const etiquetas = etiqueta
    ? etiqueta.split(',').map(t => t.trim()).filter(Boolean)
    : []

  const waMsg = encodeURIComponent(`Hola! Me interesa la propiedad: ${titulo}. ¿Me pueden dar más información?`)

  const handleConsultar = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.open(`${WA_URL}?text=${waMsg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <Link
      to={`/propiedades/${id}`}
      className={styles.card}
      style={{ '--delay': `${index * 0.08}s` }}
    >
      <div className={styles.imageWrap}>
        {imagen_principal ? (
          <img
            src={imagen_principal}
            alt={titulo}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.imagePlaceholder} />
        )}

        <div className={styles.badges}>
          <span className={`${styles.badge} ${styles.badgeOp}`}>{operacion}</span>
          {etiquetas.map(tag => (
            <span key={tag} className={`${styles.badge} ${styles.badgeLabel}`}>{tag}</span>
          ))}
          {destacada && <span className={`${styles.badge} ${styles.badgeStar}`}>★ Destacada</span>}
        </div>

        <div className={styles.tipo}>{tipo}</div>
      </div>

      <div className={styles.body}>
        <p className={styles.location}>
          <MapPin size={12} />
          {ciudad}{provincia ? `, ${provincia}` : ''}
        </p>

        <h3 className={`${styles.title} serif`}>{titulo}</h3>

        <ul className={styles.specs}>
          {area > 0 && (
            <li><Maximize2 size={13} /><span>{formatArea(area)}</span></li>
          )}
          {dormitorios > 0 && (
            <li><Bed size={13} /><span>{dormitorios} dorm.</span></li>
          )}
          {banos > 0 && (
            <li><Bath size={13} /><span>{banos} baño{banos > 1 ? 's' : ''}</span></li>
          )}
          {cocheras > 0 && (
            <li><Car size={13} /><span>{cocheras} coch.</span></li>
          )}
        </ul>
      </div>

      <div className={styles.footer}>
        <button className={styles.consultarBtn} onClick={handleConsultar}>
          <WhatsAppIcon />
          Consultar precio
        </button>
        <span className={styles.verBtn}>
          Ver más <span className={styles.arrow}>→</span>
        </span>
      </div>
    </Link>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
