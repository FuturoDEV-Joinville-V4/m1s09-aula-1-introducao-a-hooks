import { useEffect, useState } from 'react'

export function Apresentou() {
    const [estado, setEstado] = useState(false)

    useEffect(() => {
        console.log('Renderizou seu componente!', estado)
    }, [estado])

    return (
        <div>
            <p>
                <strong>Componente sendo apresentado.</strong>
            </p>
            <code>{estado.toString()}</code>
            <button onClick={() => setEstado(false)}>Alterar valor</button>
        </div>
    )
}