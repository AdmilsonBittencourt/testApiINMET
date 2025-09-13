// src/pages/DetalhesEstacao/index.tsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Estacao } from '../../types/estacao';
import './styles.css';

const DetalhesEstacao: React.FC = () => {
  // O hook 'useNavigate' nos dá uma função para navegar programmaticamente.
  const navigate = useNavigate();
  // O hook 'useLocation' nos dá acesso ao objeto de localização,
  // que inclui o 'state' que passamos ao navegar.
  const location = useLocation();
  const estacao = location.state?.estacao as Estacao;

  // Se o usuário chegar a esta página sem dados (ex: digitando a URL diretamente),
  // mostramos uma mensagem e um botão para voltar.
  if (!estacao) {
    return (
      <div className="detalhes-container">
        <h1>Erro</h1>
        <p>Nenhuma informação da estação foi encontrada.</p>
        <button onClick={() => navigate('/')} className="botao-voltar">Voltar para a lista</button>
      </div>
    );
  }

  // Transforma o objeto em um array de [chave, valor] para facilitar a exibição.
  const detalhes = Object.entries(estacao);

  return (
    <div className="detalhes-container">
      <h1>Detalhes da Estação: {estacao.DC_NOME}</h1>
      <div className="tabela-detalhes">
        {detalhes.map(([chave, valor]) => (
          <div className="linha-detalhe" key={chave}>
            <strong className="chave-detalhe">{chave}</strong>
            <span className="valor-detalhe">{valor || 'N/A'}</span>
          </div>
        ))}
      </div>
      <button onClick={() => navigate('/')} className="botao-voltar">
        &larr; Voltar para a lista
      </button>
    </div>
  );
};

export default DetalhesEstacao;