import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LogOut, Plus, Search, Eye, Edit2, Trash2,
  Home, List, Settings, ExternalLink,
  Building2, TrendingUp, Star,
} from 'lucide-react'
import { useProperties } from '../hooks/useProperties'
import { useAuth } from '../hooks/useAuth'
import { formatPrice } from '../utils/format'
import styles from './Admin.module.css'

export default function Admin() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { data: properties = [], isLoading } = useProperties()
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('propiedades')

  const handleLogout = () => { logout(); navigate('/admin/login') }

  const filtered = useMemo(() => {
    if (!search) return properties
    const q = search.toLowerCase()
    return properties.filter(p =>
      p.titulo?.toLowerCase().includes(q) ||
      p.ciudad?.toLowerCase().includes(q) ||
      p.tipo?.toLowerCase().includes(q)
    )
  }, [properties, search])

  const stats = useMemo(() => ({
    total: properties.length,
    venta: properties.filter(p => p.operacion === 'Venta').length,
    alquiler: properties.filter(p => p.operacion === 'Alquiler').length,
    destacadas: properties.filter(p => p.destacada).length,
  }), [properties])

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <span className={styles.logoMark}>T</span>
          <div>
            <strong>TERRANOR</strong>
            <small>Admin</small>
          </div>
        </div>

        <nav className={styles.sidebarNav}>
          <button
            className={`${styles.navItem} ${tab === 'propiedades' ? styles.navActive : ''}`}
            onClick={() => setTab('propiedades')}
          >
            <List size={18} /> Propiedades
          </button>
          <button
            className={`${styles.navItem} ${tab === 'config' ? styles.navActive : ''}`}
            onClick={() => setTab('config')}
          >
            <Settings size={18} /> Configuración
          </button>
          <Link to="/" className={styles.navItem} target="_blank">
            <ExternalLink size={18} /> Ver sitio
          </Link>
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          <LogOut size={16} /> Cerrar sesión
        </button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {tab === 'propiedades' && (
          <>
            {/* Header */}
            <div className={styles.mainHeader}>
              <div>
                <h1 className={`serif ${styles.mainTitle}`}>Propiedades</h1>
                <p className={styles.mainSub}>Administrá tu catálogo inmobiliario</p>
              </div>
              <div className={styles.mainActions}>
                <a
                  href="https://docs.google.com/spreadsheets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.sheetBtn}
                >
                  Abrir Google Sheets <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className={styles.statsGrid}>
              <StatCard icon={Building2} label="Total" value={stats.total} />
              <StatCard icon={TrendingUp} label="En venta" value={stats.venta} color="var(--brand)" />
              <StatCard icon={Home} label="En alquiler" value={stats.alquiler} color="#2563eb" />
              <StatCard icon={Star} label="Destacadas" value={stats.destacadas} color="var(--gold)" />
            </div>

            {/* Table */}
            <div className={styles.tableCard}>
              <div className={styles.tableHeader}>
                <div className={styles.searchWrap}>
                  <Search size={15} className={styles.searchIcon} />
                  <input
                    type="text"
                    placeholder="Buscar propiedad…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className={styles.searchInput}
                  />
                </div>
                <span className={styles.tableCount}>{filtered.length} propiedades</span>
              </div>

              {isLoading ? (
                <div className={styles.tableLoading}>
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`skeleton ${styles.rowSkeleton}`} />
                  ))}
                </div>
              ) : (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Propiedad</th>
                        <th>Tipo</th>
                        <th>Operación</th>
                        <th>Precio</th>
                        <th>Ciudad</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(p => (
                        <tr key={p.id}>
                          <td>
                            <div className={styles.cellTitle}>
                              {p.imagen_principal && (
                                <img src={p.imagen_principal} alt="" className={styles.cellImg} />
                              )}
                              <span>{p.titulo}</span>
                            </div>
                          </td>
                          <td><span className={styles.chip}>{p.tipo}</span></td>
                          <td>
                            <span className={`${styles.chip} ${p.operacion === 'Venta' ? styles.chipSale : styles.chipRent}`}>
                              {p.operacion}
                            </span>
                          </td>
                          <td className={styles.priceCell}>{formatPrice(p.precio, p.moneda)}</td>
                          <td className={styles.cityCell}>{p.ciudad}</td>
                          <td>
                            {p.destacada
                              ? <span className={`${styles.chip} ${styles.chipFeatured}`}>★ Destacada</span>
                              : <span className={styles.chip}>Normal</span>
                            }
                          </td>
                          <td>
                            <div className={styles.actions}>
                              <Link
                                to={`/propiedades/${p.id}`}
                                target="_blank"
                                className={styles.actionBtn}
                                title="Ver"
                              >
                                <Eye size={15} />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filtered.length === 0 && (
                    <div className={styles.emptyTable}>
                      <p>No se encontraron propiedades</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'config' && (
          <div className={styles.configSection}>
            <h1 className={`serif ${styles.mainTitle}`}>Configuración</h1>
            <p className={styles.mainSub}>Variables de entorno del proyecto</p>

            <div className={styles.configCard}>
              <h3>Google Sheets</h3>
              <p>Para conectar el catálogo a Google Sheets, creá un archivo <code>.env</code> en la raíz del proyecto con las siguientes variables:</p>
              <pre className={styles.codeBlock}>{`# .env
VITE_SHEET_ID=tu_sheet_id_aqui
VITE_GOOGLE_API_KEY=tu_api_key_aqui
VITE_ADMIN_PASSWORD=tu_contraseña_segura`}</pre>
              <p className={styles.hint}>
                El Sheet ID lo encontrás en la URL de tu Google Sheets: <br />
                <code>https://docs.google.com/spreadsheets/d/<strong>[SHEET_ID]</strong>/edit</code>
              </p>
            </div>

            <div className={styles.configCard}>
              <h3>Estructura de la hoja</h3>
              <p>La hoja debe llamarse <code>Propiedades</code> con estas columnas en orden (fila 1 = encabezados, datos desde fila 2):</p>
              <div className={styles.columnsGrid}>
                {[
                  'id', 'titulo', 'tipo', 'operacion', 'precio', 'moneda',
                  'ubicacion', 'ciudad', 'provincia', 'superficie_total',
                  'superficie_cubierta', 'ambientes', 'dormitorios', 'banos',
                  'cocheras', 'descripcion', 'imagen_principal', 'imagenes',
                  'destacada', 'activa', 'etiqueta',
                ].map((col, i) => (
                  <div key={col} className={styles.colChip}>
                    <span className={styles.colIdx}>{String.fromCharCode(65 + i)}</span>
                    <code>{col}</code>
                  </div>
                ))}
              </div>
              <p className={styles.hint}>
                <strong>imagenes:</strong> URLs separadas por comas.<br />
                <strong>destacada / activa:</strong> escribí <code>si</code> o <code>no</code>.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statIcon} style={{ color: color || 'var(--ink-3)' }}>
        <Icon size={20} />
      </div>
      <div>
        <p className={styles.statValue}>{value}</p>
        <p className={styles.statLabel}>{label}</p>
      </div>
    </div>
  )
}
