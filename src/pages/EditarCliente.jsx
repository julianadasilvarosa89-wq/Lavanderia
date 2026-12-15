import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function EditarCliente() {
    const { id } = useParams()
    const [nome, setNome] = useState('')
    const [telefone, setTelefone] = useState('')
    const [email, setEmail] = useState('')
    const [endereco, setEndereco] = useState('')
    const navegar = useNavigate()

    useEffect(() => {
        async function carregarCliente() {
            const { data, error } = await supabase
                .from('clientes')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao carregar cliente: ' + error.message)
            } else {
                setNome(data.nome)
                setTelefone(data.telefone || '')
                setEmail(data.email || '')
                setEndereco(data.endereco || '')
            }
        }

        carregarCliente()
    }, [id])

    async function atualizar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('clientes')
            .update({
                nome,
                telefone,
                email,
                endereco
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar cliente: ' + error.message)
        } else {
            alert('Cliente atualizado com sucesso!')
            navegar('/clientes')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Editar Cliente</h1>

                <form className="formulario-cadastro" onSubmit={atualizar}>
                    <CampoTexto label="Nome" tipo="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                    <CampoTexto label="Telefone" tipo="text" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
                    <CampoTexto label="E-mail" tipo="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <CampoTexto label="Endereço" tipo="text" value={endereco} onChange={(e) => setEndereco(e.target.value)} />

                    <div className="botoes-formulario">
                        <Botao type="submit">Atualizar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/clientes')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarCliente