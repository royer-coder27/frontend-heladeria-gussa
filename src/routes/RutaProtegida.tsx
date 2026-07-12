import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/AuthContext'

type RutaProtegidaProps = {
  children: ReactNode
  rolesPermitidos?: ('admin' | 'vendedora')[]
}

export const RutaProtegida = (props: RutaProtegidaProps) => {
  const { autenticado, rol } = useAuth()

  if (!autenticado) {
    return <Navigate to="/login" />
  }

  if (props.rolesPermitidos && !props.rolesPermitidos.includes(rol!)) {
    return <Navigate to="/dashboard" />
  }

  return <>{props.children}</>
}