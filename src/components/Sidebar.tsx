import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/AuthContext'

export const Sidebar = () => {
  const { cerrarSesion } = useAuth()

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
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/categorias">Categorías</Link></li>
        <li><Link to="/ventas">Ventas</Link></li>
        <li><Link to="/compras">Compras</Link></li>
        <li><Link to="/inventario">Inventario</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/proveedores">Proveedores</Link></li>
        <li><Link to="/promociones-admin">Promociones</Link></li>
        <li><Link to="/delivery">Delivery</Link></li>
        <li><Link to="/reportes">Reportes</Link></li>
        <li>
          <Link to="/login" onClick={() => cerrarSesion()}>
            Cerrar sesión
          </Link>
        </li>
      </ul>
    </aside>
  )
}