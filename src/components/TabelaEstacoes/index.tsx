// src/components/TabelaEstacoes/index.tsx
import React from 'react';
// Importamos o hook useNavigate para podermos navegar para outra página.
import { useNavigate } from 'react-router-dom';
import { Estacao } from '../../types/estacao';
import './styles.css';

interface TabelaProps {
  estacoes: Estacao[];
}

const TabelaEstacoes: React.FC<TabelaProps> = ({ estacoes }) => {
  const navigate = useNavigate();

  // Esta função será chamada quando uma linha for clicada.
  const handleRowClick = (estacao: Estacao) => {
    // Usamos navigate para ir para a nova URL.
    // O primeiro argumento é o caminho (path).
    // O segundo é um objeto de opções, onde passamos a estação completa via 'state'.
    navigate(`/estacao/${estacao.CD_ESTACAO}`, { state: { estacao } });
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Código</th>
            <th>Estado (UF)</th>
            <th>Situação</th>
            <th>Tipo</th>
          </tr>
        </thead>
        <tbody>
          {estacoes.length === 0 ? (
            <tr>
              <td colSpan={5}>Nenhuma estação encontrada.</td>
            </tr>
          ) : (
            estacoes.map((estacao) => (
              // Adicionamos o evento onClick na linha <tr>
              // e uma classe para o efeito visual de clique.
              <tr 
                key={estacao.CD_ESTACAO} 
                onClick={() => handleRowClick(estacao)}
                className="linha-clicavel"
              >
                <td>{estacao.DC_NOME}</td>
                <td>{estacao.CD_ESTACAO}</td>
                <td>{estacao.SG_ESTADO}</td>
                <td>{estacao.CD_SITUACAO}</td>
                <td>{estacao.TP_ESTACAO}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaEstacoes;