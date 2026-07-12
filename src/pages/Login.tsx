import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { useAuth } from '../hooks/AuthContext'
import logoGussa from '../assets/logo-gussa.png'
import fondoHelados from '../assets/fondo-helados.png'
import './Login.css'

const credenciales = {
  admin: { usuario: 'admin', contrasena: '1234' },
  vendedora: { usuario: 'vendedora', contrasena: '5678' },
}

const IconoUsuario = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const IconoCandado = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

export const Login = () => {
  const [rol, setRol] = useState<'admin' | 'vendedora'>('admin')
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const { iniciarSesion } = useAuth()

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault()

    if (usuario === '' || contrasena === '') {
      setError('Debes completar usuario y contraseña')
      return
    }

    const credencialesEsperadas = credenciales[rol]

    if (usuario === credencialesEsperadas.usuario && contrasena === credencialesEsperadas.contrasena) {
      setError('')
      iniciarSesion(rol)
      navigate('/dashboard')
    } else {
      setError('Usuario o contraseña incorrectos')
    }
  }

  return (
    <div className="login-contenedor">
      <div className="login-tarjeta">
        <div
          className="login-panel-info"
          style={{ backgroundImage: `url(${fondoHelados})` }}
        >
          <div className="login-panel-info-overlay" aria-hidden="true" />
          <div className="login-panel-info-contenido">
            <h2>Bienvenido a</h2>
            <div className="login-logo-marco">
              <img src={logoGussa} alt="Logo Gussa" className="login-logo" />
            </div>
            <h1>Gussa</h1>
            <p>
              Helados artesanales, conos, milkshakes y mucho más, hechos con amor en{' '}
              <span className="login-destacado">Ayacucho</span>.
            </p>
          </div>
        </div>

        <div className="login-panel-formulario">
          <div className="login-panel-formulario-contenido">
            <h2>Iniciar sesión</h2>

            <div className="selector-rol">
              <button
                type="button"
                className={rol === 'admin' ? 'tab-rol activo' : 'tab-rol'}
                onClick={() => setRol('admin')}
              >
                Administrador
              </button>
              <button
                type="button"
                className={rol === 'vendedora' ? 'tab-rol activo' : 'tab-rol'}
                onClick={() => setRol('vendedora')}
              >
                Vendedora
              </button>
            </div>

            <form onSubmit={manejarEnvio} className="login-form">
              <Input
                label="Usuario"
                value={usuario}
                onChange={(nuevoValor) => setUsuario(nuevoValor)}
                placeholder="Ingresa tu usuario"
                icon={<IconoUsuario />}
              />

              <Input
                label="Contraseña"
                value={contrasena}
                onChange={(nuevoValor) => setContrasena(nuevoValor)}
                placeholder="Ingresa tu contraseña"
                type="password"
                icon={<IconoCandado />}
              />

              {error && <p className="login-error">{error}</p>}

              <div className="login-botones">
                <Button texto="Ingresar" onClick={() => {}} />
              </div>

              <p className="login-olvido">
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('/recuperar-contrasena') }}>
                  ¿Olvidaste tu contraseña?
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}