import { Route, Routes } from 'react-router-dom';
import Gestao from './Gestao.jsx';
import Inicio from './Inicio.jsx';
import Cabecalho from './Cabecalho.jsx';
import Rodape from './Rodape.jsx';
import NotFound from './NotFound.jsx'

function App() {
  return(
    <>
    <Cabecalho />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/gestao" element={<Gestao />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </main>
    
    <Rodape />
    </>
  );
}

export default App;