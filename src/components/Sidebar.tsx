import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/AuthContext'

export const Sidebar = () => {
  const { rol, cerrarSesion } = useAuth()

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      backgroundColor: '#e0f7fa',
      padding: '24px 16px',
      boxSizing: 'border-box'
    }}>
      <h2 style={{ color: '#ff69b4', marginBottom: '24px' }}>Gussa</h2>
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Ambos roles */}
        <li><Link to="/dashboard">Dashboard</Link></li>

        {/* Solo Admin */}
        {rol === 'admin' && <li><Link to="/productos">Productos</Link></li>}
        {rol === 'admin' && <li><Link to="/categorias">Categorías</Link></li>}

        {/* Ambos roles */}
        <li><Link to="/ventas">Ventas</Link></li>

        {/* Solo Admin */}
        {rol === 'admin' && <li><Link to="/compras">Compras</Link></li>}

        {/* Ambos roles */}
        <li><Link to="/inventario">Inventario</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>

        {/* Solo Admin */}
        {rol === 'admin' && <li><Link to="/proveedores">Proveedores</Link></li>}
        {rol === 'admin' && <li><Link to="/promociones-admin">Promociones</Link></li>}

        {/* Ambos roles */}
        <li><Link to="/delivery">Delivery</Link></li>

        {/* Solo Admin */}
        {rol === 'admin' && <li><Link to="/reportes">Reportes</Link></li>}

        {/* Ambos roles */}
        <li>
          <Link to="/login" onClick={() => cerrarSesion()}>
            Cerrar sesión
          </Link>
        </li>
      </ul>
    </aside>
  )
}