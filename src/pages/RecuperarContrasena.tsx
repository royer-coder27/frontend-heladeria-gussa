import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import './RecuperarContrasena.css'

export const RecuperarContrasena = () => {
  const [correo, setCorreo] = useState('')
  const [enviado, setEnviado] = useState(false)
  const navigate = useNavigate()

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault()
    if (correo === '') return
    setEnviado(true)
  }

  return (
    <div className="recuperar-contenedor">
      <div className="recuperar-panel">
        <h2>Recuperar contraseña</h2>

        {!enviado ? (
          <form onSubmit={manejarEnvio} className="recuperar-form">
            <Input
              label="Correo electrónico"
              value={correo}
              onChange={(nuevoValor) => setCorreo(nuevoValor)}
              placeholder="Ingresa tu correo"
              type="email"
            />
            <Button texto="Enviar enlace" onClick={() => {}} />
          </form>
        ) : (
          <p className="recuperar-confirmacion">
            Si el correo existe en nuestro sistema, te enviaremos las instrucciones (simulado, sin backend todavía).
          </p>
        )}

        <p className="recuperar-volver">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login') }}>
            Volver a iniciar sesión
          </a>
        </p>
      </div>
    </div>
  )
}