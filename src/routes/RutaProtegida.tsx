import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/AuthContext'

type RutaProtegidaProps = {
  children: ReactNode;
}

export const RutaProtegida = (props: RutaProtegidaProps) => {
  const { estaLogueado } = useAuth()

  if (!estaLogueado) {
    return <Navigate to="/login" />
  }

  return <>{props.children}</>
}