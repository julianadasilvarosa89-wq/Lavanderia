import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function EditarPedido() {
    const { id } = useParams()
    const [clientes, setClientes] = useState([])
    const [servicos, setServicos] = useState([])
    const [clienteId, setClienteId] = useState('')
    const [servicoId, setServicoId] = useState('')
    const [quantidade, setQuantidade] = useState('1')
    const [valorTotal, setValorTotal] = useState('')
    const [status, setStatus] = useState('Em lavagem')
    const [dataEntrega, setDataEntrega] = useState('')
    const navegar = useNavigate()

    useEffect(() => {
        async function carregarDados() {
            const { data: listaClientes } = await supabase
                .from('clientes')
                .select('id, nome')
                .order('nome', { ascending: true })

            const { data: listaServicos } = await supabase
                .from('servicos')
                .select('id, nome')
                .order('nome', { ascending: true })

            setClientes(listaClientes || [])
            setServicos(listaServicos || [])

            const { data, error } = await supabase
                .from('pedidos')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao carregar pedido: ' + error.message)
            } else {
                setClienteId(data.cliente_id)
                setServicoId(data.servico_id)
                setQuantidade(data.quantidade)
                setValorTotal(data.valor_total)
                setStatus(data.status)
                setDataEntrega(data.data_entrega || '')
            }
        }

        carregarDados()
    }, [id])

    async function atualizar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('pedidos')
            .update({
                cliente_id: clienteId,
                servico_id: servicoId,
                quantidade: Number(quantidade),
                valor_total: Number(valorTotal),
                status,
                data_entrega: dataEntrega
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar pedido: ' + error.message)
        } else {
            alert('Pedido atualizado com sucesso!')
            navegar('/pedidos')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Editar Pedido</h1>

                <form className="formulario-cadastro" onSubmit={atualizar}>
                    <div className="campo-select">
                        <label>Cliente</label>
                        <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} required>
                            <option value="">Selecione um cliente</option>
                            {clientes.map((cliente) => (
                                <option key={cliente.id} value={cliente.id}>
                                    {cliente.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="campo-select">
                        <label>Tipo de Lavagem</label>
                        <select value={servicoId} onChange={(e) => setServicoId(e.target.value)} required>
                            <option value="">Selecione um tipo de lavagem</option>
                            {servicos.map((servico) => (
                                <option key={servico.id} value={servico.id}>
                                    {servico.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    <CampoTexto label="Quantidade de Peças" tipo="number" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} />
                    <CampoTexto label="Valor Total (R$)" tipo="number" value={valorTotal} onChange={(e) => setValorTotal(e.target.value)} />
                    <CampoTexto label="Data de Entrega" tipo="date" value={dataEntrega} onChange={(e) => setDataEntrega(e.target.value)} />

                    <div className="campo-select">
                        <label>Status</label>
                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="Em lavagem">Em lavagem</option>
                            <option value="Pronto para retirada">Pronto para retirada</option>
                            <option value="Entregue">Entregue</option>
                        </select>
                    </div>

                    <div className="botoes-formulario">
                        <Botao type="submit">Atualizar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/pedidos')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarPedido