import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
    const [totalClientes, setTotalClientes] = useState(0)
    const [totalServicos, setTotalServicos] = useState(0)
    const [totalPedidos, setTotalPedidos] = useState(0)

    useEffect(() => {
        async function carregarIndicadores() {
            const { count: clientes } = await supabase
                .from('clientes')
                .select('*', { count: 'exact', head: true })

            const { count: servicos } = await supabase
                .from('servicos')
                .select('*', { count: 'exact', head: true })

            const { count: pedidos } = await supabase
                .from('pedidos')
                .select('*', { count: 'exact', head: true })

            setTotalClientes(clientes || 0)
            setTotalServicos(servicos || 0)
            setTotalPedidos(pedidos || 0)
        }

        carregarIndicadores()
    }, [])

    return (
        <PaginaLayout>
            <h2>Dashboard</h2>
            <p>Bem-vindo ao sistema de gestão da lavanderia comercial!</p>

            <div className="indicadores">
                <CartaoIndicador
                    titulo="Clientes cadastrados"
                    valor={totalClientes}
                />
                <CartaoIndicador
                    titulo="Tipos de lavagem"
                    valor={totalServicos}
                />
                <CartaoIndicador
                    titulo="Pedidos registrados"
                    valor={totalPedidos}
                />
            </div>
        </PaginaLayout>
    )
}

export default Dashboard