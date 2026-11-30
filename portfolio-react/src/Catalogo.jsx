import { useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';



function App() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(''); 

  async function buscarTecnologias() {
    try {
    const resposta = await fetch(API + '/api/tecnologias');
    if (!resposta.ok) {
      throw new Error('a API respondeu ' + resposta.status);
    }
        const dados = await resposta.json();
    setTecnologias(dados);
    } catch (falha) {
    setErro('Não deu para carregar as tecnologias: ' + falha.message)
    }
    setCarregando(false);
  }

  useEffect(() => {
    buscarTecnologias();
  }, []);
  return(
    <>

      <main>
        <h2>Tecnologias</h2>
        {carregando && <p>Carregando tecnologias...</p>}
        {erro && <p className="erro">{erro}</p>}
        <div className="cards">
          {tecnologias.map((p) => (
            <CardProjeto
            key={p.id}
            nome={p.nome}
            categoria={p.categoria}
            descricao={p.descricao}
            ano_criacao={p.ano_criacao}
            />
          ))}
          
          
        </div>
        
    </main>
    
    </>
  );
}

export default App;