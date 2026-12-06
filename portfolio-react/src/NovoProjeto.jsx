import { useState } from 'react';
import API from './api.js';

function NovoProjeto({ token }) {
    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [tecnologias, setTecnologias] = useState('');
    const [ano, setAno] = useState('');
    const [link_github, setLink_github] = useState('');
    const [aviso, setAviso] = useState('');
    const [erro, setErro] = useState('');

    async function salvar(e) {
        e.preventDefault();
        setAviso('');
        setErro('');
        try {
            const resposta = await fetch(API + '/api/projetos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' ,
                    'Authorization': 'Bearer ' + token,
                },
                body: JSON.stringify({  nome: nome, descricao: descricao, tecnologias: tecnologias, ano: ano, link_github: link_github }),
            });
            const dados = await resposta.json();
            if (!resposta.ok) {
                throw new Error(dados.erro);
            }
            setAviso('Projeto ' + dados.id + ' cadastrado.');
            setNome('');
            setDescricao('');
            setTecnologias('');
            setAno('');
            setLink_github('');
        } catch (falha) {
            setErro('Não deu para salvar: ' + falha.message);
        }
    }
    return (
        <form onSubmit={salvar}>
            <h3>Novo projeto</h3>
            <label>
                Nome
                <input name="nome" value={nome} onChange={(e) => setNome(e.target.value)} />
                 </label>
                 <label>
                    Descrição
                    <textarea name="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
                 </label>
                 <label>
                    Tecnologias
                    <input name="tecnologias" value={tecnologias} onChange={(e) => setTecnologias(e.target.value)} />
                 </label>
                  <label>
                    Ano
                    <input name="ano" value={ano} onChange={(e) => setAno(e.target.value)} />
                 </label>
                  <label>
                    Link_github
                    <input name="link_github" value={link_github} onChange={(e) => setLink_github(e.target.value)} />
                 </label>
                 <button type="submit">Salvar</button>
                 {aviso && <p className="aviso">{aviso}</p>}
                 {erro && <p className="erro">{erro}</p>}
        </form>
    );
}

export default NovoProjeto;