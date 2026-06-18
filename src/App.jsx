import { useState } from 'react';

function App() {
  // Estado inicial da variável count
  const [count, setCount] = useState(1);
  const [numero,setNumero] = useState(0)
  const [tamanho_tab, setTamanho_tab] = useState(1)

  const handlemais = () =>{
    if(count < 10) setCount(count + 1)
  }

  const handlemenos = () =>{
    if(count > 0) setCount(count - 1)
  }
  return (
    <>
      <h1>Contador: {count}</h1>

      
      {/* é um manipulador de eventos que executa um bloco de código ou função quando o usuário clica em um elemento da página */}
      <button onClick={handlemais}>
        +
      </button>
      <button onClick={handlemenos}>
        -
      </button>
      <hr />
      <h1 className={numero >= 0 ? "positivo" :"negativo"}>{numero ? numero >= 0 ? "Positivo" : "Negativo" : ""}</h1>
      {console.log(numero)}
      <h1>OnChange : {numero}</h1>
      <input 
      type="submit"
      name="numero"
      value="+" onClick={() =>setNumero(parseInt(numero + 1))}  />
      <input 
      type="text"
      name="numero"
      value={numero ? numero : ""} onChange={({target}) => setNumero(parseInt(target.value))}/>



      <hr />
      <h1>TABUADA</h1>
      <p>Tamanho da tabuada</p>  <input type="text" onChange={({target}) => {setTamanho_tab(parseInt(target.value))}} />
      

      <h1>Resultado</h1>
      <ul>

      {Array.from({length : tamanho_tab + 1}).map((_,i) => (
          <li>{numero} x {i} = {numero * i} </li>

      ))}

      </ul>
    </>
    
  );
}

export default App;