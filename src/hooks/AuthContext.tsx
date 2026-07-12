import { createContext, useContext, useState, type ReactNode } from 'react'

type Rol = 'admin' | 'vendedora' | null

interface AuthContextType {
  autenticado: boolean
  rol: Rol
  iniciarSesion: (rolElegido: 'admin' | 'vendedora') => void
  cerrarSesion: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const obtenerRolGuardado = (): Rol => {
  const rolGuardado = localStorage.getItem('gussa-rol')
  if (rolGuardado === 'admin' || rolGuardado === 'vendedora') {
    return rolGuardado
  }
  return null
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [rol, setRol] = useState<Rol>(obtenerRolGuardado())
  const [autenticado, setAutenticado] = useState(obtenerRolGuardado() !== null)

  const iniciarSesion = (rolElegido: 'admin' | 'vendedora') => {
    setAutenticado(true)
    setRol(rolElegido)
    localStorage.setItem('gussa-rol', rolElegido)
  }

  const cerrarSesion = () => {
    setAutenticado(false)
    setRol(null)
    localStorage.removeItem('gussa-rol')
  }

  return (
    <AuthContext.Provider value={{ autenticado, rol, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const contexto = useContext(AuthContext)
  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return contexto
}