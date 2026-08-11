import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import styles from './AdminLogin.module.css'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 400))
    const ok = login(password)
    setLoading(false)
    if (ok) navigate('/admin')
    else setError('Contraseña incorrecta')
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <span className={styles.logoMark}>T</span>
          <div>
            <strong>TERRANOR</strong>
            <small>Panel de administración</small>
          </div>
        </div>

        <h1 className={`serif ${styles.title}`}>Acceso privado</h1>
        <p className={styles.sub}>Ingresá tu contraseña para continuar</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="password">Contraseña</label>
            <div className={styles.inputWrap}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                id="password"
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className={error ? styles.inputError : ''}
              />
              <button type="button" className={styles.toggle} onClick={() => setShow(s => !s)}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && <p className={styles.errorMsg}>{error}</p>}
          </div>

          <button type="submit" className={styles.submit} disabled={loading || !password}>
            {loading ? <span className={styles.spinner} /> : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  )
}
