import { useState } from 'react'
import { InputText } from './components/InputText'
import { ThemeToggle } from './components/ThemeToggle'
import { Apresentou } from './components/Apresentou'
import { ListaFilmesSeries } from './components/ListaFilmesSeries'
import { Produtos } from './components/Produtos'

// const [] = useState()

function App() {
  const [contador, setContador] = useState(0)
  // var valor = 0;
  

  return (
    <div>
      <h1>Valor do estado: {contador}</h1>
      <button onClick={() => {
        // estado[1](estado[0] + 1)
        const total = contador + 1

        setContador(total)
      }}>Atualizar o estado</button>

      <br />
      <br />
      <hr />
      <br />
      <h1>Valor atualizado em tempo real</h1>
      
      <InputText />
      <InputText />

      <br />
      <br />
      <hr />
      <br />

      <strong>Alterando Tema</strong>
      
      <ThemeToggle />
      
      <br />
      <hr />
      <br />

      <h1>Efeitos colaterais</h1>

      <Apresentou />


      <br />
      <hr />
      <br />

      <h1>useEffect + useState</h1>

      <ListaFilmesSeries />

      <br />
      <hr />
      <br />

      <h1>useEffect + fetch + useState (Buscando dados em api)</h1>

      <Produtos />
    </div>
  )
}

export default App
