import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

type AuthContextType = {
  estaLogueado: boolean;
  iniciarSesion: () => void;
  cerrarSesion: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

type AuthProviderProps = {
  children: ReactNode;
}

export const AuthProvider = (props: AuthProviderProps) => {
  const [estaLogueado, setEstaLogueado] = useState(false)

  const iniciarSesion = () => {
    setEstaLogueado(true)
  }

  const cerrarSesion = () => {
    setEstaLogueado(false)
  }

  return (
    <AuthContext.Provider value={{ estaLogueado, iniciarSesion, cerrarSesion }}>
      {props.children}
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