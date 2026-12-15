import Login from '../pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import Servicos from './pages/Servicos'
import Pedidos from './pages/Pedidos'
import { supabase } from '../supabase'
import './App.css'

function Menu() {
  const pagina = useLocation().pathname
  if (pagina === '/') return null
  return (
    <div className="menu">
      <h2>Lavanderia</h2>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/clientes">Clientes</Link>
      <Link to="/servicos">Tipos de Lavagem</Link>
      <Link to="/pedidos">Pedidos</Link>
      <Link to="/">Sair</Link>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="tela">
        <Menu />
        <div className="conteudo">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/pedidos" element={<Pedidos />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}