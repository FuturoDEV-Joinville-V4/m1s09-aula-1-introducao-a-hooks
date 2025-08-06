import { useEffect, useState } from "react"

const filmesESeries = [
    { titulo: 'O Gatilho', categoria: 'series'},
    { titulo: 'Jogo da morte', categoria: 'series'},
    { titulo: 'Ted Lasso', categoria: 'series'},
    { titulo: 'Como treinar seu Dragão', categoria: 'filmes'},
    { titulo: 'Batman', categoria: 'filmes'},
]

export function ListaFilmesSeries() {
    const [lista, setLista] = useState(filmesESeries)
    const [categoria, setCategoria] = useState('todos')


    useEffect(() => {
        if(categoria === 'todos') {
            setLista(filmesESeries)
        } else if(categoria === 'filmes') {
            const filmes = filmesESeries.filter((item) => item.categoria === 'filmes')
            setLista(filmes)
        } else {
            const series = filmesESeries.filter((item) => item.categoria === 'series')

            setLista(series)
        }

    }, [categoria])

    return (
        <div>
            <p>
                <strong>Filtros:</strong>
                <button 
                    style={{ background: categoria === 'todos' ? '#646cffaa' : undefined}}
                    onClick={() => setCategoria('todos')}
                >
                    Todos
                </button>
                <button 
                    style={{ background: categoria === 'filmes' ? '#646cffaa' : undefined}}
                    onClick={() => setCategoria('filmes')}
                >
                    Filmes
                </button>
                <button 
                    style={{ background: categoria === 'series' ? '#646cffaa' : undefined}}
                    onClick={() => setCategoria('series')}
                >
                    Series
                </button>
            </p>


            <p>
                <strong>Filmes|Series:</strong>
            </p>

            <ul>
                {
                    lista.map((item) => (
                        <li key={item.titulo}>{item.titulo} - {item.categoria}</li>
                    ))
                }
            </ul>
        </div>
    )
}