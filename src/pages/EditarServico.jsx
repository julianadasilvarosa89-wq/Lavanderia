import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function EditarServico() {
    const { id } = useParams()
    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [preco, setPreco] = useState('')
    const [prazo, setPrazo] = useState('')
    const navegar = useNavigate()

    useEffect(() => {
        async function carregarServico() {
            const { data, error } = await supabase
                .from('servicos')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao carregar tipo de lavagem: ' + error.message)
            } else {
                setNome(data.nome)
                setDescricao(data.descricao || '')
                setPreco(data.preco)
                setPrazo(data.prazo || '')
            }
        }

        carregarServico()
    }, [id])

    async function atualizar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('servicos')
            .update({
                nome,
                descricao,
                preco: Number(preco),
                prazo
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar tipo de lavagem: ' + error.message)
        } else {
            alert('Tipo de lavagem atualizado com sucesso!')
            navegar('/servicos')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Editar Tipo de Lavagem</h1>

                <form className="formulario-cadastro" onSubmit={atualizar}>
                    <CampoTexto label="Nome do Serviço" tipo="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                    <CampoTexto label="Descrição" tipo="text" value={descricao} onChange={(e) => setDescricao(e.target.value)} required={false} />
                    <CampoTexto label="Preço (R$)" tipo="number" value={preco} onChange={(e) => setPreco(e.target.value)} />
                    <CampoTexto label="Prazo Estimado" tipo="text" value={prazo} onChange={(e) => setPrazo(e.target.value)} />

                    <div className="botoes-formulario">
                        <Botao type="submit">Atualizar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/servicos')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarServico