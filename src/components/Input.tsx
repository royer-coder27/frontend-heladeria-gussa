import { useState, type ReactNode } from 'react'
import './Input.css'

type InputProps = {
  label: string;
  value: string;
  onChange: (nuevoValor: string) => void;
  placeholder?: string;
  type?: string;
  icon?: ReactNode;
}

export const Input = (props: InputProps) => {
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const esCampoContrasena = props.type === 'password'

  const tipoFinal = esCampoContrasena && mostrarContrasena ? 'text' : props.type || 'text'

  return (
    <div className="campo-input">
      <label>{props.label}</label>
      <div className="campo-input-wrapper">
        {props.icon && <span className="campo-input-icono">{props.icon}</span>}

        <input
          type={tipoFinal}
          value={props.value}
          placeholder={props.placeholder}
          onChange={(e) => props.onChange(e.target.value)}
          className={props.icon ? 'con-icono' : ''}
        />

        {esCampoContrasena && (
          <button
            type="button"
            className="boton-ver-contrasena"
            onClick={() => setMostrarContrasena(!mostrarContrasena)}
            aria-label={mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {mostrarContrasena ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.5 18.5 0 0 1 4.22-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s3-8 11-8 11 8 11 8-3 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  )
}