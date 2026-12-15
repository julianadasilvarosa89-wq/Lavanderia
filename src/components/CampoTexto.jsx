import './CampoTexto.css'

function CampoTexto({ label, tipo, value, onChange, required = true }) {
    return (
        <div className="campo-texto">
            <label>{label}</label>
            <input
                type={tipo}
                value={value}
                onChange={onChange}
                required={required}
            />
        </div>
    )
}

export default CampoTexto