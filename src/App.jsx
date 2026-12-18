import { useState } from 'react'
import './App.css'

function App() {

  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState("");
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  function handleChange(e) {
    setNovoItem(e.target.value);
  }

  function handleAdicionar() {
    if (novoItem.trim() === "") {
      return;
    }

    if (indiceEdicao !== null) {
      const novosItens = [...itens];
      novosItens[indiceEdicao] = novoItem;

      setItens(novosItens);
      setIndiceEdicao(null);
    } else {
      setItens([...itens, novoItem]);
    }

    setNovoItem("");
  }

  function handleEditar(index) {
    setNovoItem(itens[index]);
    setIndiceEdicao(index);
  }

  function handleRemove(index) {
    setItens((prev) => prev.filter((item, i) => i !== index));

    if (indiceEdicao === index) {
      setIndiceEdicao(null);
      setNovoItem("");
    } else if (indiceEdicao !== null && index < indiceEdicao) {
      setIndiceEdicao(indiceEdicao - 1);
    }
  }

  return (
    <div className="container">
      <div className="crud-box">
        <h1>CRUD em React</h1>

        <br></br>

        <div className="formulario">
          <input
            type="text"
            placeholder="Digite um item"
            value={novoItem}
            onChange={handleChange}
          />

          <button className="btn-adicionar" onClick={handleAdicionar}>
            {indiceEdicao !== null ? "Salvar alteração" : "Adicionar"}
          </button>
        </div>

        <p className="quantidade">
          Quantidade de itens: {itens.length}
        </p>

        <ul className="lista">
          {itens.map((item, index) => (
            <li key={index} className="item">
              <span>{item}</span>

              <div className="acoes">
                <button
                  className="btn-editar"
                  onClick={() => handleEditar(index)}
                >
                  Atualizar
                </button>

                <button
                  className="btn-remover"
                  onClick={() => handleRemove(index)}
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>

        {itens.length === 0 && (
          <p className="mensagem-vazia">
            Nenhum item cadastrado.
          </p>
        )}
      </div>
    </div>
  )
}

export default App