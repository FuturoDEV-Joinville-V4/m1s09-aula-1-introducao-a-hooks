import { useState } from 'react'


export function InputText() {
    const [texto, setTexto] = useState('')

    return (
        <div>
            <p>Valor do input em tempo real: </p>
            <code>{texto}</code>
            <br />
            <input 
                placeholder='Digite um texto' 
                value={texto}
                onChange={(event) => {
                    const valor = event.target.value
                    
                    setTexto(valor)                    
                }} 
            />
        </div>
    )
}