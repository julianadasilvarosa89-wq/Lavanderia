import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Pedidos.css'
import './Formularios.css'

function Pedidos() {
    const [pedidos, setPedidos] = useState([])
    const [filtroStatus, setFiltroStatus] = useState('')
    const navegar = useNavigate()

    async function carregarPedidos() {
        const { data, error } = await supabase
            .from('pedidos')
            .select('*, clientes(nome), servicos(nome)')
            .order('created_at', { ascending: false })

        if (error) {
            alert('Erro ao carregar pedidos: ' + error.message)
        } else {
            setPedidos(data)
        }
    }

    useEffect(() => {
        carregarPedidos()
    }, [])

    async function excluirPedido(id) {
        const confirmar = window.confirm('Deseja realmente excluir este pedido?')
        if (!confirmar) return

        const { error } = await supabase
            .from('pedidos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir pedido: ' + error.message)
        } else {
            alert('Pedido excluído com sucesso!')
            carregarPedidos()
        }
    }

    const pedidosFiltrados = pedidos.filter((pedido) =>
        filtroStatus ? pedido.status === filtroStatus : true
    )

    return (
        <PaginaLayout>
            <div className="pagina-pedidos">
                <div className="cabecalho-pedidos">
                    <h1>Pedidos cadastrados</h1>
                    <Botao type="button" onClick={() => navegar('/pedidos/novo')}>
                        Novo pedido
                    </Botao>
                </div>

                <div className="barra-filtros">
                    <select value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)}>
                        <option value="">Todos os status</option>
                        <option value="Em lavagem">Em lavagem</option>
                        <option value="Pronto para retirada">Pronto para retirada</option>
                        <option value="Entregue">Entregue</option>
                    </select>
                </div>

                <table className="tabela-pedidos">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Tipo de Lavagem</th>
                            <th>Qtd. Peças</th>
                            <th>Valor Total</th>
                            <th>Entrega</th>
                            <th>Status</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pedidosFiltrados.map((pedido) => (
                            <tr key={pedido.id}>
                                <td>{pedido.clientes?.nome}</td>
                                <td>{pedido.servicos?.nome}</td>
                                <td>{pedido.quantidade}</td>
                                <td>R$ {Number(pedido.valor_total).toFixed(2).replace('.', ',')}</td>
                                <td>{pedido.data_entrega}</td>
                                <td>{pedido.status}</td>
                                <td>
                                    <button
                                        className="botao-acao"
                                        onClick={() => navegar(`/pedidos/editar/${pedido.id}`)}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        className="botao-acao botao-excluir"
                                        onClick={() => excluirPedido(pedido.id)}
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Pedidos