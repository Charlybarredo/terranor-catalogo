import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import { TIPOS, OPERACIONES } from '../utils/format'
import styles from './Filters.module.css'

const PRECIO_MAX_DEFAULT = 500000

export default function Filters({ filters, onChange }) {
  const [showPrice, setShowPrice] = useState(false)
  const set = (key, val) => onChange({ ...filters, [key]: val })

  const precioMin = filters.precioMin ?? 0
  const precioMax = filters.precioMax ?? PRECIO_MAX_DEFAULT

  const hasActiveFilters = filters.search || filters.operacion || filters.tipo ||
    filters.precioMin > 0 || (filters.precioMax && filters.precioMax < PRECIO_MAX_DEFAULT)

  const handleClear = () => onChange({
    search: '', operacion: '', tipo: '', orden: '',
    precioMin: 0, precioMax: PRECIO_MAX_DEFAULT,
  })

  return (
    <div className={styles.wrap}>
      {/* Row 1: search + dropdowns */}
      <div className={styles.bar}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Buscar por dirección, barrio, tipo…"
            className={styles.search}
            value={filters.search}
            onChange={e => set('search', e.target.value)}
          />
        </div>

        <select
          className={styles.select}
          value={filters.operacion}
          onChange={e => set('operacion', e.target.value)}
        >
          <option value="">Operación</option>
          {OPERACIONES.map(o => <option key={o} value={o}>{o}</option>)}
        </select>

        <select
          className={styles.select}
          value={filters.tipo}
          onChange={e => set('tipo', e.target.value)}
        >
          <option value="">Tipo</option>
          {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <select
          className={styles.select}
          value={filters.orden}
          onChange={e => set('orden', e.target.value)}
        >
          <option value="">Ordenar</option>
          <option value="destacadas">Destacadas primero</option>
          <option value="recientes">Más recientes primero</option>
        </select>

        <button
          className={`${styles.priceToggle} ${showPrice ? styles.priceToggleActive : ''}`}
          onClick={() => setShowPrice(s => !s)}
        >
          Precio <ChevronDown size={14} className={showPrice ? styles.chevronUp : ''} />
        </button>

        {hasActiveFilters && (
          <button className={styles.clear} onClick={handleClear}>
            Limpiar
          </button>
        )}
      </div>

      {/* Row 2: price range (collapsible) */}
      {showPrice && (
        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>Rango de precio (USD)</span>
          <div className={styles.rangeWrap}>
            <div className={styles.rangeInputs}>
              <div className={styles.rangeField}>
                <label>Desde</label>
                <input
                  type="range"
                  min={0}
                  max={PRECIO_MAX_DEFAULT}
                  step={10000}
                  value={precioMin}
                  className={styles.range}
                  onChange={e => {
                    const v = Number(e.target.value)
                    set('precioMin', Math.min(v, precioMax - 10000))
                  }}
                />
                <span className={styles.rangeVal}>
                  USD {precioMin.toLocaleString('es-AR')}
                </span>
              </div>
              <div className={styles.rangeField}>
                <label>Hasta</label>
                <input
                  type="range"
                  min={0}
                  max={PRECIO_MAX_DEFAULT}
                  step={10000}
                  value={precioMax}
                  className={styles.range}
                  onChange={e => {
                    const v = Number(e.target.value)
                    set('precioMax', Math.max(v, precioMin + 10000))
                  }}
                />
                <span className={styles.rangeVal}>
                  {precioMax >= PRECIO_MAX_DEFAULT
                    ? 'Sin límite'
                    : `USD ${precioMax.toLocaleString('es-AR')}`}
                </span>
              </div>
            </div>
          </div>
          <p className={styles.priceNote}>El precio no se muestra al público. Solo filtra internamente.</p>
        </div>
      )}
    </div>
  )
}
