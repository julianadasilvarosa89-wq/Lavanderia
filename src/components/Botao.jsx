import './Botao.css'

function Botao({ children, type = 'submit', onClick }) {
    return (
        <button className="botao" type={type} onClick={onClick}>
            {children}
        </button>
    )
}

export default Botao