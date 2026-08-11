import { Link } from 'react-router-dom'
import { Calendar, Tag, ArrowRight } from 'lucide-react'
import { useBlog } from '../hooks/useBlog'
import styles from './Blog.module.css'

function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  const months = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']
  return `${parseInt(d)} ${months[parseInt(m) - 1]} ${y}`
}

export default function Blog() {
  const { data: posts = [], isLoading } = useBlog()

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <p className={styles.eyebrow}>Terranor · Blog</p>
          <h1 className={`${styles.title} serif`}>Noticias &amp; Análisis</h1>
          <p className={styles.subtitle}>
            El mercado inmobiliario explicado para que puedas tomar mejores decisiones.
          </p>
        </div>
      </div>

      <div className="container">
        {isLoading ? (
          <div className={styles.loading}>
            <div className={styles.spinner} />
          </div>
        ) : (
          <div className={styles.grid}>
            {posts.map((post, i) => (
              <PostCard key={post.id} post={post} featured={i === 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function PostCard({ post, featured }) {
  return (
    <Link
      to={`/noticias/${post.slug}`}
      className={`${styles.card} ${featured ? styles.cardFeatured : ''}`}
    >
      {post.imagen && (
        <div className={styles.cardImg}>
          <img src={post.imagen} alt={post.titulo} />
          <span className={styles.cardTag}>
            <Tag size={10} />
            {post.tag}
          </span>
        </div>
      )}
      <div className={styles.cardBody}>
        {post.fecha && (
          <span className={styles.cardDate}>
            <Calendar size={11} />
            {formatDate(post.fecha)}
          </span>
        )}
        <h2 className={`${styles.cardTitle} serif`}>{post.titulo}</h2>
        <p className={styles.cardResumen}>{post.resumen}</p>
        <span className={styles.cardCta}>
          Leer nota <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  )
}
