import { useEffect, useState } from "react"

export function Produtos() {
    const [produtos, setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true)

    async function buscarProdutos() {
        try {
            const resposta = await fetch('https://dummyjson.com/products')
            const dados = await resposta.json()
            
            if(dados.products) {
                setProdutos(dados.products)
                
            }
        } catch (error) {
            console.log(error)
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        buscarProdutos()
    }, [])

    // console.log(produtos)

    if(carregando) {
        return <div><h1>Carregando....</h1></div>
    }

    return (
        <div>
            <p>Lista de produtos</p>
            <ul>
                {produtos.map((produto) => (
                    <li key={produto.id}>{produto.title} - {produto.price}</li>
                ))}
            </ul>
        </div>
    )
}