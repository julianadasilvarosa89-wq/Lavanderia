import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function NovoServico() {
    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [preco, setPreco] = useState('')
    const [prazo, setPrazo] = useState('')
    const navegar = useNavigate()

    async function salvar(evento) {
        evento.preventDefault()

        const { error } = await supabase.from('servicos').insert([
            {
                nome,
                descricao,
                preco: Number(preco),
                prazo
            }
        ])

        if (error) {
            alert('Erro ao cadastrar tipo de lavagem: ' + error.message)
        } else {
            alert('Tipo de lavagem cadastrado com sucesso!')
            navegar('/servicos')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Novo Tipo de Lavagem</h1>

                <form className="formulario-cadastro" onSubmit={salvar}>
                    <CampoTexto label="Nome do Serviço" tipo="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                    <CampoTexto label="Descrição" tipo="text" value={descricao} onChange={(e) => setDescricao(e.target.value)} required={false} />
                    <CampoTexto label="Preço (R$)" tipo="number" value={preco} onChange={(e) => setPreco(e.target.value)} />
                    <CampoTexto label="Prazo Estimado (ex: 48 horas)" tipo="text" value={prazo} onChange={(e) => setPrazo(e.target.value)} />

                    <div className="botoes-formulario">
                        <Botao type="submit">Salvar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/servicos')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoServico