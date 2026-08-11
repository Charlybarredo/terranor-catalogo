import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft, MapPin, Maximize2, Bed, Bath, Car,
  Share2, ChevronLeft, ChevronRight, Play,
} from 'lucide-react'
import { useProperty } from '../hooks/useProperties'
import { formatArea, WA_URL } from '../utils/format'
import styles from './PropertyDetail.module.css'

const WA_BASE = `${WA_URL}?text=`

function isVideo(url) {
  if (!url) return false
  return /\.(mp4|webm|ogg|mov)$/i.test(url) ||
    /youtube\.com|youtu\.be|vimeo\.com/.test(url)
}

export default function PropertyDetail() {
  const { id } = useParams()
  const { data: property, isLoading } = useProperty(id)
  const [mediaIndex, setMediaIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ nombre: '', telefono: '', consulta: '' })

  if (isLoading) return (
    <div className={styles.loading}>
      <div className="skeleton" style={{ width: '100%', height: '60vh' }} />
    </div>
  )

  if (!property) return (
    <div className={styles.notFound}>
      <h2 className="serif">Propiedad no encontrada</h2>
      <Link to="/propiedades" className={styles.backLink}>
        <ArrowLeft size={16} /> Volver al catálogo
      </Link>
    </div>
  )

  const allMedia = [property.imagen_principal, ...property.imagenes].filter(Boolean)
  const currentMedia = allMedia[mediaIndex] || ''
  const currentIsVideo = isVideo(currentMedia)

  const prev = () => setMediaIndex(i => (i - 1 + allMedia.length) % allMedia.length)
  const next = () => setMediaIndex(i => (i + 1) % allMedia.length)

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Hola! Mi nombre es ${form.nombre} y mi teléfono es ${form.telefono}. ` +
      `Consulta sobre la propiedad "${property.titulo}" (ID: ${property.id}): ${form.consulta}`
    )
    window.open(`${WA_BASE}${msg}`, '_blank', 'noopener,noreferrer')
  }

  const waQuickMsg = encodeURIComponent(
    `Hola! Me interesa la propiedad: ${property.titulo} (ID: ${property.id}). ¿Me pueden dar más información?`
  )

  const etiquetas = property.etiqueta
    ? property.etiqueta.split(',').map(t => t.trim()).filter(Boolean)
    : []

  return (
    <div className={styles.page}>
      <div className={`container ${styles.backWrap}`}>
        <Link to="/propiedades" className={styles.backLink}>
          <ArrowLeft size={16} /> Volver al catálogo
        </Link>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Left: media + details */}
          <div>
            {/* Gallery */}
            <div className={styles.gallery}>
              {currentIsVideo ? (
                <VideoPlayer url={currentMedia} />
              ) : currentMedia ? (
                <img src={currentMedia} alt={property.titulo} className={styles.mainImg} />
              ) : null}

              {allMedia.length > 1 && (
                <>
                  <button className={`${styles.navBtn} ${styles.navPrev}`} onClick={prev}>
                    <ChevronLeft size={20} />
                  </button>
                  <button className={`${styles.navBtn} ${styles.navNext}`} onClick={next}>
                    <ChevronRight size={20} />
                  </button>
                  <div className={styles.counter}>{mediaIndex + 1} / {allMedia.length}</div>
                  <div className={styles.thumbs}>
                    {allMedia.map((media, i) => (
                      <button
                        key={i}
                        className={`${styles.thumb} ${i === mediaIndex ? styles.thumbActive : ''}`}
                        onClick={() => setMediaIndex(i)}
                      >
                        {isVideo(media) ? (
                          <div className={styles.thumbVideo}>
                            <Play size={14} />
                          </div>
                        ) : (
                          <img src={media} alt="" />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className={styles.galleryBadges}>
                {etiquetas.map(tag => (
                  <span key={tag} className={styles.badgeLabel}>{tag}</span>
                ))}
                <span className={styles.badgeOp}>{property.operacion}</span>
              </div>
            </div>

            {/* Description */}
            <div className={styles.descBlock}>
              <h3 className="serif">Descripción</h3>
              <p>{property.descripcion || 'Sin descripción disponible.'}</p>
            </div>

            {/* Specs */}
            <div className={styles.specsBlock}>
              <h3 className="serif">Características</h3>
              <div className={styles.specsGrid}>
                {property.superficie_total > 0 && (
                  <SpecRow label="Sup. total" value={formatArea(property.superficie_total)} />
                )}
                {property.superficie_cubierta > 0 && (
                  <SpecRow label="Sup. cubierta" value={formatArea(property.superficie_cubierta)} />
                )}
                {property.dormitorios > 0 && (
                  <SpecRow label="Dormitorios" value={property.dormitorios} />
                )}
                {property.banos > 0 && (
                  <SpecRow label="Baños" value={property.banos} />
                )}
                {property.cocheras > 0 && (
                  <SpecRow label="Cocheras" value={property.cocheras} />
                )}
                <SpecRow label="Tipo" value={property.tipo} />
                <SpecRow label="Operación" value={property.operacion} />
                {property.ciudad && (
                  <SpecRow
                    label="Ciudad"
                    value={`${property.ciudad}${property.provincia ? `, ${property.provincia}` : ''}`}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right: sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <p className={styles.sidebarType}>{property.tipo}</p>
              <h1 className={`serif ${styles.sidebarTitle}`}>{property.titulo}</h1>

              <p className={styles.sidebarLocation}>
                <MapPin size={14} />
                {property.ubicacion && <span>{property.ubicacion} — </span>}
                {property.ciudad}{property.provincia ? `, ${property.provincia}` : ''}
              </p>

              <p className={styles.precioConsultar}>Precio a consultar</p>

              <ul className={styles.sidebarSpecs}>
                {property.superficie_cubierta > 0 && (
                  <li><Maximize2 size={15} /><span>{formatArea(property.superficie_cubierta)}</span></li>
                )}
                {property.dormitorios > 0 && (
                  <li><Bed size={15} /><span>{property.dormitorios} dorm.</span></li>
                )}
                {property.banos > 0 && (
                  <li><Bath size={15} /><span>{property.banos} baño{property.banos > 1 ? 's' : ''}</span></li>
                )}
                {property.cocheras > 0 && (
                  <li><Car size={15} /><span>{property.cocheras} coch.</span></li>
                )}
              </ul>

              {/* WhatsApp rápido */}
              <a
                href={`${WA_BASE}${waQuickMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
              >
                <WhatsAppIcon />
                Consultar por WhatsApp
              </a>

              {/* Formulario de consulta */}
              <div className={styles.formDivider}>
                <span>o envianos tu consulta</span>
              </div>

              <form onSubmit={handleFormSubmit} className={styles.contactForm}>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  required
                  value={form.nombre}
                  onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  type="tel"
                  placeholder="Tu teléfono"
                  required
                  value={form.telefono}
                  onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                />
                <textarea
                  placeholder="¿Qué te interesa saber sobre esta propiedad?"
                  required
                  rows={3}
                  value={form.consulta}
                  onChange={e => setForm(f => ({ ...f, consulta: e.target.value }))}
                />
                <button type="submit">
                  <WhatsAppIcon />
                  Enviar consulta
                </button>
              </form>

              <button className={styles.shareBtn} onClick={handleShare}>
                <Share2 size={14} />
                {copied ? '¡Enlace copiado!' : 'Compartir propiedad'}
              </button>
            </div>

            <div className={styles.agentCard}>
              <div className={styles.agentAvatar}>T</div>
              <div>
                <p className={styles.agentName}>Equipo Terranor</p>
                <p className={styles.agentTitle}>Villa María · Córdoba</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vendedor CTA */}
        <div className={styles.vendedorCta}>
          <span>¿Tenés una propiedad similar para vender? </span>
          <a
            href={`${WA_BASE}${encodeURIComponent('Hola! Tengo una propiedad para vender y me gustaría que la tasen.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablemos →
          </a>
        </div>
      </div>
    </div>
  )
}

function VideoPlayer({ url }) {
  const ytEmbed = getYoutubeEmbed(url)
  const vimeoEmbed = getVimeoEmbed(url)

  if (ytEmbed || vimeoEmbed) {
    return (
      <iframe
        src={ytEmbed || vimeoEmbed}
        className={styles.mainImg}
        style={{ border: 0 }}
        allow="autoplay; fullscreen"
        allowFullScreen
        title="Video"
      />
    )
  }

  return (
    <video
      src={url}
      controls
      className={styles.mainImg}
      style={{ background: '#000' }}
    />
  )
}

function SpecRow({ label, value }) {
  return (
    <div className={styles.specRow}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function getYoutubeEmbed(url) {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/)
  if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1`
  return null
}

function getVimeoEmbed(url) {
  const m = url.match(/vimeo\.com\/(\d+)/)
  if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`
  return null
}
