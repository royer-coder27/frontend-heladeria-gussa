import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from '../components/Input'
import { Button } from '../components/Button'

export const Login = () => {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault()

    if (usuario === '' || contrasena === '') {
      setError('Debes completar usuario y contraseña')
      return
    }

    if (usuario === 'admin' && contrasena === '1234') {
      setError('')
      navigate('/dashboard')
    } else {
      setError('Usuario o contraseña incorrectos')
    }
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh'
    }}>
      <form onSubmit={manejarEnvio} style={{
        backgroundColor: '#ffffff',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        width: '320px'
      }}>
        <h2 style={{ textAlign: 'center', color: '#ff69b4' }}>Gussa</h2>

        <Input
          label="Usuario"
          value={usuario}
          onChange={(nuevoValor) => setUsuario(nuevoValor)}
          placeholder="Ingresa tu usuario"
        />

        <Input
          label="Contraseña"
          value={contrasena}
          onChange={(nuevoValor) => setContrasena(nuevoValor)}
          placeholder="Ingresa tu contraseña"
          type="password"
        />

        {error && <p style={{ color: 'red' }}>{error}</p>}

<Button texto="Ingresar" onClick={() => {}} />      </form>
    </div>
  )
}