import { useState } from 'react';


function Contato() {
    const [nome, setNome] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [aviso, setAviso] = useState('');

    function enviar(e) {
        e.preventDefauult();
        setAviso('Obrigado, ' + nome + '! Mensagem com ' + mensagem.length + 'caracteres, pronta pra envio.');
        setNome('');
        setMensagem('');
    }

    return (
        <section className="contato">
            <h2>Contato</h2>
            <form onSubmit={enviar}>
            <label>
                Seu nome
                <input name="nome" value={nome} onChange={(e) => setNome(e.target.value)} />
            </label>
            <label>
        <textarea name="mensagem" value={mensagem} onChange={(e) => setMensagem(e.target.value)} />
            </label>
            <button type="submit">Enviar</button>
            </form>
             <p>Olá, {nome}! Sua mensagem tem {mensagem.length} caracteres.</p>
        <p className="aviso">{aviso}</p>
        </section>
        
    );
}

export default Contato;