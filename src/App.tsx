import { Button } from './components/Button'

function App() {
  return (
    <div>
      <h1>Prueba de Button</h1>
      <Button texto="Guardar" onClick={() => alert('Hiciste clic en Guardar')} />
      <Button texto="Ingresar" onClick={() => alert('Hiciste clic en Ingresar')} />
    </div>
  )
}

export default App