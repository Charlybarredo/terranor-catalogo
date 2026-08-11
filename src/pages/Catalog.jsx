import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProperties } from '../hooks/useProperties'
import PropertyCard from '../components/PropertyCard'
import Filters from '../components/Filters'
import { WA_URL } from '../utils/format'
import styles from './Catalog.module.css'

const PRECIO_MAX_DEFAULT = 500000
const WA_CONTACTO = `${WA_URL}?text=${encodeURIComponent('Hola! Estoy buscando una propiedad y me gustaría que me asesoren.')}`

export default function Catalog() {
  const [params] = useSearchParams()
  const [filters, setFilters] = useState({
    search: '',
    operacion: params.get('operacion') || '',
    tipo: params.get('tipo') || '',
    orden: '',
    precioMin: 0,
    precioMax: PRECIO_MAX_DEFAULT,
  })

  const { data: properties = [], isLoading, isError } = useProperties()

  // Si filtraron por Campo, mostramos mensaje especial sin resultados
  const esCampo = filters.tipo === 'Campo'

  const filtered = useMemo(() => {
    if (esCampo) return []
    let list = [...properties]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      list = list.filter(p =>
        p.titulo?.toLowerCase().includes(q) ||
        p.ciudad?.toLowerCase().includes(q) ||
        p.ubicacion?.toLowerCase().includes(q) ||
        p.tipo?.toLowerCase().includes(q)
      )
    }
    if (filters.operacion) list = list.filter(p => p.operacion === filters.operacion)
    if (filters.tipo) list = list.filter(p => p.tipo === filters.tipo)

    // Filtro de precio (interno, nunca visible al público)
    if (filters.precioMin > 0) list = list.filter(p => p.precio >= filters.precioMin)
    if (filters.precioMax < PRECIO_MAX_DEFAULT) list = list.filter(p => !p.precio || p.precio <= filters.precioMax)

    if (filters.orden === 'destacadas') list.sort((a, b) => Number(b.destacada) - Number(a.destacada))
    else if (filters.orden === 'recientes') list.reverse()

    return list
  }, [properties, filters, esCampo])

  const handleClear = () => setFilters({
    search: '', operacion: '', tipo: '', orden: '',
    precioMin: 0, precioMax: PRECIO_MAX_DEFAULT,
  })

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <p className={styles.eyebrow}>Catálogo</p>
          <h1 className={`serif ${styles.title}`}>Propiedades disponibles</h1>
          <p className={styles.subtitle}>
            Villa María y la región. Urbanas y rurales.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Filters */}
        <div className={styles.filtersWrap}>
          <Filters filters={filters} onChange={setFilters} />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className={styles.grid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.cardSkeleton}>
                <div className={`skeleton ${styles.skImg}`} />
                <div className={styles.skBody}>
                  <div className="skeleton" style={{ height: 12, width: '55%' }} />
                  <div className="skeleton" style={{ height: 22, marginTop: 8 }} />
                  <div className="skeleton" style={{ height: 16, width: '40%', marginTop: 10 }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className={styles.empty}>
            <p>No se pudieron cargar las propiedades. Verificá la configuración de Google Sheets.</p>
          </div>
        )}

        {/* Campo: mensaje exclusivo */}
        {!isLoading && !isError && esCampo && (
          <div className={styles.campoMsg}>
            <div className={styles.campoInner}>
              <p className={styles.campoEyebrow}>Operaciones exclusivas</p>
              <h2 className={`serif ${styles.campoTitle}`}>Campos</h2>
              <p className={styles.campoText}>
                Los campos los trabajamos de forma exclusiva y reservada. Cada operación es única.
                Contactanos y un asesor te va a presentar las oportunidades disponibles según tu perfil de inversión.
              </p>
              <a
                href={`${WA_URL}?text=${encodeURIComponent('Hola! Estoy interesado en campos. ¿Pueden informarme sobre las oportunidades disponibles?')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.campoBtn}
              >
                <WhatsAppIcon />
                Hablar con un asesor
              </a>
            </div>
          </div>
        )}

        {/* Resultados normales */}
        {!isLoading && !isError && !esCampo && (
          <>
            <p className={styles.count}>
              {filtered.length} propiedad{filtered.length !== 1 ? 'es' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
            </p>

            {filtered.length === 0 ? (
              /* Sin resultados con filtros activos */
              <div className={styles.noResults}>
                <div className={styles.noResultsInner}>
                  <h3 className="serif">No encontramos propiedades con esas características</h3>
                  <p>
                    No tenemos propiedades publicadas con esas características en este momento,
                    pero puede que tengamos algo que se ajuste a lo que buscás.
                    Dejanos tu nombre, teléfono y qué estás buscando, y te avisamos cuando ingrese algo.
                  </p>
                  <NoResultsForm />
                  <button className={styles.clearBtn} onClick={handleClear}>
                    Ver todas las propiedades
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.grid}>
                  {filtered.map((p, i) => (
                    <PropertyCard key={p.id} property={p} index={i} />
                  ))}
                </div>

                {/* Mensaje al final cuando hay resultados */}
                <div className={styles.bottomMsg}>
                  <p>
                    ¿No encontraste lo que buscabas? Puede que tengamos propiedades que aún no están publicadas.
                  </p>
                  <a
                    href={WA_CONTACTO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.bottomMsgBtn}
                  >
                    <WhatsAppIcon />
                    Contactanos y te asesoramos
                  </a>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function NoResultsForm() {
  const [form, setForm] = useState({ nombre: '', telefono: '', busqueda: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Hola! Mi nombre es ${form.nombre}. Mi teléfono es ${form.telefono}. Estoy buscando: ${form.busqueda}`
    )
    window.open(`${WA_URL}?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className={styles.noResultsForm}>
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
        placeholder="¿Qué estás buscando?"
        required
        rows={3}
        value={form.busqueda}
        onChange={e => setForm(f => ({ ...f, busqueda: e.target.value }))}
      />
      <button type="submit">
        <WhatsAppIcon />
        Enviar por WhatsApp
      </button>
    </form>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
