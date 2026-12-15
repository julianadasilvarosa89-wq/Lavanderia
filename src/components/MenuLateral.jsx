import './MenuLateral.css'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

function MenuLateral() {
    const navegar = useNavigate()

    function paginaDashboard(e) {
        e.preventDefault()
        navegar('/dashboard')
    }

    function paginaServicos(e) {
        e.preventDefault()
        navegar('/servicos')
    }

    function paginaClientes(e) {
        e.preventDefault()
        navegar('/clientes')
    }

    function paginaPedidos(e) {
        e.preventDefault()
        navegar('/pedidos')
    }

    async function sair() {
        await supabase.auth.signOut()
        navegar('/')
    }

    return (
        <aside className="menu-lateral">
            <h2>Menu</h2>
            <ul>
                <li>
                    <a href="#" onClick={paginaDashboard}>Dashboard</a>
                </li>
                <li>
                    <a href="#" onClick={paginaServicos}>Tipos de Lavagem</a>
                </li>
                <li>
                    <a href="#" onClick={paginaClientes}>Clientes</a>
                </li>
                <li>
                    <a href="#" onClick={paginaPedidos}>Pedidos</a>
                </li>
            </ul>
            <br />
            <button onClick={sair}>
                Sair
            </button>
        </aside>
    )
}

export default MenuLateral