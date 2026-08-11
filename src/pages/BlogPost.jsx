import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Tag, ExternalLink, MessageCircle } from 'lucide-react'
import { usePost } from '../hooks/useBlog'
import { WA_URL } from '../utils/format'
import styles from './BlogPost.module.css'

function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  const months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
  return `${parseInt(d)} de ${months[parseInt(m) - 1]} de ${y}`
}

function renderContent(text) {
  return text.split('\n\n').map((block, i) => {
    if (block.startsWith('**') && block.endsWith('**')) {
      return <h3 key={i} className={styles.contentH3}>{block.slice(2, -2)}</h3>
    }
    const parts = block.split(/(\*\*[^*]+\*\*)/).map((p, j) => {
      if (p.startsWith('**') && p.endsWith('**')) {
        return <strong key={j}>{p.slice(2, -2)}</strong>
      }
      return p
    })
    return <p key={i} className={styles.contentP}>{parts}</p>
  })
}

export default function BlogPost() {
  const { slug } = useParams()
  const { data: post, isLoading } = usePost(slug)

  const [form, setForm] = useState({ nombre: '', telefono: '', consulta: '' })

  function handleWA(e) {
    e.preventDefault()
    const { nombre, telefono, consulta } = form
    if (!nombre.trim() || !telefono.trim()) return
    const msg = encodeURIComponent(
      `Hola, leí la nota "${post.titulo}" en su sitio web y quiero consultarles algo.\n\nNombre: ${nombre}\nTeléfono: ${telefono}\n${consulta ? `Consulta: ${consulta}` : ''}`
    )
    window.open(`${WA_URL}?text=${msg}`, '_blank', 'noopener')
  }

  if (isLoading) {
    return (
      <div className={styles.loadingWrap}>
        <div className={styles.spinner} />
      </div>
    )
  }

  if (!post) {
    return (
      <div className={styles.notFound}>
        <h2>Nota no encontrada</h2>
        <Link to="/noticias" className={styles.backLink}>
          <ArrowLeft size={14} /> Volver a Noticias
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      {/* Back */}
      <div className={`container ${styles.backWrap}`}>
        <Link to="/noticias" className={styles.backLink}>
          <ArrowLeft size={14} /> Volver a Noticias
        </Link>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Main column */}
          <article className={styles.article}>
            {/* Meta */}
            <div className={styles.meta}>
              {post.tag && (
                <span className={styles.tag}>
                  <Tag size={11} /> {post.tag}
                </span>
              )}
              {post.fecha && (
                <span className={styles.date}>
                  <Calendar size={11} /> {formatDate(post.fecha)}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className={`${styles.title} serif`}>{post.titulo}</h1>

            {/* Hero image */}
            {post.imagen && (
              <div className={styles.heroImg}>
                <img src={post.imagen} alt={post.titulo} />
              </div>
            )}

            {/* Resumen destacado */}
            <p className={styles.lead}>{post.resumen}</p>

            {/* Contenido */}
            <div className={styles.content}>
              {renderContent(post.contenido)}
            </div>

            {/* Fuente */}
            {post.fuente_url && (
              <div className={styles.fuente}>
                <span className={styles.fuenteLabel}>Fuente:</span>
                <a
                  href={post.fuente_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.fuenteLink}
                >
                  {post.fuente_label || post.fuente_url}
                  <ExternalLink size={12} />
                </a>
              </div>
            )}

            {/* Cómo te afecta */}
            {post.como_te_afecta && (
              <div className={styles.comoTeAfecta}>
                <div className={styles.ctaHeader}>
                  <span className={styles.ctaBadge}>Opinión del asesor</span>
                  <h3 className={styles.ctaTitle}>¿Cómo te afecta esto?</h3>
                </div>
                <p className={styles.ctaText}>{post.como_te_afecta}</p>
              </div>
            )}

            {/* Formulario de contacto */}
            <div className={styles.contactBlock}>
              <h3 className={`${styles.contactTitle} serif`}>¿Tenés alguna consulta?</h3>
              <p className={styles.contactSub}>
                Escribinos y te respondemos a la brevedad.
              </p>
              <form className={styles.form} onSubmit={handleWA}>
                <div className={styles.formRow}>
                  <input
                    type="text"
                    placeholder="Tu nombre *"
                    value={form.nombre}
                    onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Tu teléfono *"
                    value={form.telefono}
                    onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                    required
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Tu consulta (opcional)"
                  value={form.consulta}
                  onChange={e => setForm(f => ({ ...f, consulta: e.target.value }))}
                />
                <button type="submit" className={styles.waBtn}>
                  <MessageCircle size={17} />
                  Consultar por WhatsApp
                </button>
              </form>
            </div>
          </article>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <p className={styles.sidebarEyebrow}>Terranor</p>
              <h3 className={`${styles.sidebarTitle} serif`}>
                ¿Necesitás asesoramiento personalizado?
              </h3>
              <p className={styles.sidebarText}>
                Cada situación es distinta. Hablá con nosotros y analizamos tu caso en concreto.
              </p>
              <a
                href={`${WA_URL}?text=${encodeURIComponent('Hola, quiero consultar con un asesor de Terranor.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sidebarWa}
              >
                <MessageCircle size={16} />
                Hablar con un asesor
              </a>
            </div>

            <div className={styles.sidebarCard}>
              <h4 className={styles.sidebarNav}>Más noticias</h4>
              <Link to="/noticias" className={styles.sidebarLink}>
                Ver todas las notas →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
