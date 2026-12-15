import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const navegar = useNavigate()

    async function entrar(evento) {
        evento.preventDefault()

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password: senha
        })

        if (error) {
            alert('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }

    return (
        <div className="pagina-login">
            <form className="formulario-login" onSubmit={entrar}>
                <h1>Sistema Lavanderia</h1>
                <h2>Entrar no sistema</h2>

                <CampoTexto
                    label="E-mail"
                    tipo="email"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    value={senha}
                    onChange={(evento) => setSenha(evento.target.value)}
                />

                <Botao type="submit">Entrar</Botao>
            </form>
        </div>
    )
}

export default Login