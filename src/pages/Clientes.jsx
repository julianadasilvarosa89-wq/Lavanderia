import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Clientes.css'
import './Formularios.css'

function Clientes() {
    const [clientes, setClientes] = useState([])
    const [busca, setBusca] = useState('')
    const navegar = useNavigate()

    async function carregarClientes() {
        const { data, error } = await supabase
            .from('clientes')
            .select('*')
            .order('nome', { ascending: true })

        if (error) {
            alert('Erro ao carregar clientes: ' + error.message)
        } else {
            setClientes(data)
        }
    }

    useEffect(() => {
        carregarClientes()
    }, [])

    async function excluirCliente(id) {
        const confirmar = window.confirm('Deseja realmente excluir este cliente?')
        if (!confirmar) return

        const { error } = await supabase
            .from('clientes')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir cliente: ' + error.message)
        } else {
            alert('Cliente excluído com sucesso!')
            carregarClientes()
        }
    }

    const clientesFiltrados = clientes.filter((cliente) =>
        cliente.nome.toLowerCase().includes(busca.toLowerCase()) ||
        (cliente.telefone || '').includes(busca)
    )

    return (
        <PaginaLayout>
            <div className="pagina-clientes">
                <div className="cabecalho-clientes">
                    <h1>Clientes cadastrados</h1>
                    <Botao type="button" onClick={() => navegar('/clientes/novo')}>
                        Novo cliente
                    </Botao>
                </div>

                <div className="barra-filtros">
                    <input
                        type="text"
                        placeholder="Pesquisar por nome ou telefone..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </div>

                <table className="tabela-clientes">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Telefone</th>
                            <th>E-mail</th>
                            <th>Endereço</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientesFiltrados.map((cliente) => (
                            <tr key={cliente.id}>
                                <td>{cliente.nome}</td>
                                <td>{cliente.telefone}</td>
                                <td>{cliente.email}</td>
                                <td>{cliente.endereco}</td>
                                <td>
                                    <button
                                        className="botao-acao"
                                        onClick={() => navegar(`/clientes/editar/${cliente.id}`)}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        className="botao-acao botao-excluir"
                                        onClick={() => excluirCliente(cliente.id)}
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

export default Clientes