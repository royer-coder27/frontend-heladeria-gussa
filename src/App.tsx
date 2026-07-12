import { RutaProtegida } from './routes/RutaProtegida'
import { PrivateLayout } from './layouts/PrivateLayout'
import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from './layouts/PublicLayout'
import { Inicio } from './pages/Inicio'
import { Catalogo } from './pages/Catalogo'
import { Promociones } from './pages/Promociones'
import { Nosotros } from './pages/Nosotros'
import { Contacto } from './pages/Contacto'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={
        <PublicLayout>
          <Inicio />
        </PublicLayout>
      } />
      <Route path="/catalogo" element={
        <PublicLayout>
          <Catalogo />
        </PublicLayout>
      } />
      <Route path="/promociones" element={
        <PublicLayout>
          <Promociones />
        </PublicLayout>
      } />
      <Route path="/nosotros" element={
        <PublicLayout>
          <Nosotros />
        </PublicLayout>
      } />
      <Route path="/contacto" element={
        <PublicLayout>
          <Contacto />
        </PublicLayout>
      } />

      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={
  <RutaProtegida>
    <PrivateLayout>
      <Dashboard />
    </PrivateLayout>
  </RutaProtegida>
} />
    </Routes>
  )
}

export default App