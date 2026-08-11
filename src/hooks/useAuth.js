import { useState, useEffect } from 'react'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'terranor2024'
const STORAGE_KEY = 'terranor_admin_auth'

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored === 'true'
  })

  const login = (password) => {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, 'true')
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY)
    setIsAuthenticated(false)
  }

  return { isAuthenticated, login, logout }
}
