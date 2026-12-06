import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div>
      <h1>Página não encontrada</h1>
      <p>Este endereço não existe no Portfólio.</p>
      <Link to="/">Voltar para o início</Link>
    </div>
  )
}

export default NotFound;