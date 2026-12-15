import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function NovoCliente() {
    const [nome, setNome] = useState('')
    const [telefone, setTelefone] = useState('')
    const [email, setEmail] = useState('')
    const [endereco, setEndereco] = useState('')
    const navegar = useNavigate()

    async function salvar(evento) {
        evento.preventDefault()

        const { error } = await supabase.from('clientes').insert([
            {
                nome,
                telefone,
                email,
                endereco
            }
        ])

        if (error) {
            alert('Erro ao cadastrar cliente: ' + error.message)
        } else {
            alert('Cliente cadastrado com sucesso!')
            navegar('/clientes')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Novo Cliente</h1>

                <form className="formulario-cadastro" onSubmit={salvar}>
                    <CampoTexto label="Nome" tipo="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                    <CampoTexto label="Telefone" tipo="text" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
                    <CampoTexto label="E-mail" tipo="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <CampoTexto label="Endereço" tipo="text" value={endereco} onChange={(e) => setEndereco(e.target.value)} />

                    <div className="botoes-formulario">
                        <Botao type="submit">Salvar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/clientes')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoCliente