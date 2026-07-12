import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from './layouts/PublicLayout'
import { PrivateLayout } from './layouts/PrivateLayout'
import { RutaProtegida } from './routes/RutaProtegida'

import { Inicio } from './pages/Inicio'
import { Catalogo } from './pages/Catalogo'
import { Promociones } from './pages/Promociones'
import { Nosotros } from './pages/Nosotros'
import { Contacto } from './pages/Contacto'
import { Login } from './pages/Login'

import { Dashboard } from './pages/Dashboard'
import { Productos } from './pages/Productos'
import { Categorias } from './pages/Categorias'
import { Ventas } from './pages/Ventas'
import { Compras } from './pages/Compras'
import { Inventario } from './pages/Inventario'
import { Clientes } from './pages/Clientes'
import { Proveedores } from './pages/Proveedores'
import { PromocionesAdmin } from './pages/PromocionesAdmin'
import { Delivery } from './pages/Delivery'
import { Reportes } from './pages/Reportes'

function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<PublicLayout><Inicio /></PublicLayout>} />
      <Route path="/catalogo" element={<PublicLayout><Catalogo /></PublicLayout>} />
      <Route path="/promociones" element={<PublicLayout><Promociones /></PublicLayout>} />
      <Route path="/nosotros" element={<PublicLayout><Nosotros /></PublicLayout>} />
      <Route path="/contacto" element={<PublicLayout><Contacto /></PublicLayout>} />
      <Route path="/login" element={<Login />} />

      {/* Rutas privadas */}
      <Route path="/dashboard" element={
        <RutaProtegida><PrivateLayout><Dashboard /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/productos" element={
        <RutaProtegida><PrivateLayout><Productos /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/categorias" element={
        <RutaProtegida><PrivateLayout><Categorias /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/ventas" element={
        <RutaProtegida><PrivateLayout><Ventas /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/compras" element={
        <RutaProtegida><PrivateLayout><Compras /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/inventario" element={
        <RutaProtegida><PrivateLayout><Inventario /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/clientes" element={
        <RutaProtegida><PrivateLayout><Clientes /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/proveedores" element={
        <RutaProtegida><PrivateLayout><Proveedores /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/promociones-admin" element={
        <RutaProtegida><PrivateLayout><PromocionesAdmin /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/delivery" element={
        <RutaProtegida><PrivateLayout><Delivery /></PrivateLayout></RutaProtegida>
      } />
      <Route path="/reportes" element={
        <RutaProtegida><PrivateLayout><Reportes /></PrivateLayout></RutaProtegida>
      } />
    </Routes>
  )
}

export default App