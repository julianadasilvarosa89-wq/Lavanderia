import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Servicos.css'
import './Formularios.css'

function Servicos() {
    const [servicos, setServicos] = useState([])
    const [busca, setBusca] = useState('')
    const navegar = useNavigate()

    async function carregarServicos() {
        const { data, error } = await supabase
            .from('servicos')
            .select('*')
            .order('nome', { ascending: true })

        if (error) {
            alert('Erro ao carregar tipos de lavagem: ' + error.message)
        } else {
            setServicos(data)
        }
    }

    useEffect(() => {
        carregarServicos()
    }, [])

    async function excluirServico(id) {
        const confirmar = window.confirm('Deseja realmente excluir este tipo de lavagem?')
        if (!confirmar) return

        const { error } = await supabase
            .from('servicos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir tipo de lavagem: ' + error.message)
        } else {
            alert('Tipo de lavagem excluído com sucesso!')
            carregarServicos()
        }
    }

    const servicosFiltrados = servicos.filter((servico) =>
        servico.nome.toLowerCase().includes(busca.toLowerCase())
    )

    return (
        <PaginaLayout>
            <div className="pagina-servicos">
                <div className="cabecalho-servicos">
                    <h1>Tipos de Lavagem</h1>
                    <Botao type="button" onClick={() => navegar('/servicos/novo')}>
                        Novo tipo de lavagem
                    </Botao>
                </div>

                <div className="barra-filtros">
                    <input
                        type="text"
                        placeholder="Pesquisar tipo de lavagem..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </div>

                <table className="tabela-servicos">
                    <thead>
                        <tr>
                            <th>Serviço</th>
                            <th>Descrição</th>
                            <th>Preço</th>
                            <th>Prazo</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {servicosFiltrados.map((servico) => (
                            <tr key={servico.id}>
                                <td>{servico.nome}</td>
                                <td>{servico.descricao}</td>
                                <td>R$ {Number(servico.preco).toFixed(2).replace('.', ',')}</td>
                                <td>{servico.prazo}</td>
                                <td>
                                    <button
                                        className="botao-acao"
                                        onClick={() => navegar(`/servicos/editar/${servico.id}`)}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        className="botao-acao botao-excluir"
                                        onClick={() => excluirServico(servico.id)}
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

export default Servicos