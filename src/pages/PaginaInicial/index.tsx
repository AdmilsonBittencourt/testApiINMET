// src/App.tsx
import React, { useState, useEffect, useMemo } from 'react';
import { getEstacoes } from '../../services/api';
import { Estacao } from '../../types/estacao';
import TabelaEstacoes from '../../components/TabelaEstacoes';
import './styles.css';

function PaginaInicial() {
  // Estado para armazenar a lista completa de estações vinda da API.
  const [estacoes, setEstacoes] = useState<Estacao[]>([]);
  // Estado para armazenar o texto que o usuário digita no campo de filtro.
  const [filtro, setFiltro] = useState('');
  // Estado para controlar qual tipo de estação buscar (Automática ou Manual).
  const [tipoEstacao, setTipoEstacao] = useState<'T' | 'M'>('T');
  // Estado para controlar a mensagem de carregamento.
  const [carregando, setCarregando] = useState(true);

  // O useEffect é um "gancho" do React que executa uma função
  // sempre que uma de suas dependências (o array no final) mudar.
  // Aqui, ele vai buscar os dados sempre que 'tipoEstacao' mudar.
  useEffect(() => {
    // Define como 'carregando' para mostrar uma mensagem ao usuário.
    setCarregando(true);
    
    const buscarDados = async () => {
      const dados = await getEstacoes(tipoEstacao);
      setEstacoes(dados);
      // Após os dados serem carregados, define 'carregando' como falso.
      setCarregando(false); 
    };

    buscarDados();
  }, [tipoEstacao]); // O array de dependências

  // Esta função é chamada toda vez que o usuário digita no campo de filtro.
  const handleFiltroChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFiltro(event.target.value);
  };

  // Esta função é chamada quando o usuário troca o tipo de estação.
  const handleTipoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTipoEstacao(event.target.value as 'T' | 'M');
  };
  
  // Usamos o useMemo para otimizar a filtragem. O código dentro dele
  // só será executado novamente se 'estacoes' ou 'filtro' mudarem.
  const estacoesFiltradas = useMemo(() => {
    // Transforma o filtro em minúsculas para a busca não diferenciar maiúsculas/minúsculas.
    const filtroLowerCase = filtro.toLowerCase();

    // Se o filtro estiver vazio, retorna a lista completa.
    if (!filtroLowerCase) {
      return estacoes;
    }

    // Filtra a lista de estações.
    return estacoes.filter(estacao =>
      estacao.DC_NOME.toLowerCase().includes(filtroLowerCase) ||
      estacao.SG_ESTADO.toLowerCase().includes(filtroLowerCase) ||
      estacao.CD_ESTACAO.toLowerCase().includes(filtroLowerCase)
    );
  }, [estacoes, filtro]);


  return (
    <div className="App">
      <header className="App-header">
        <h1>Monitor de Estações Meteorológicas</h1>
      </header>
      <main>
        <div className="controles">
          <div className="filtro-tipo">
            <label>
              <input 
                type="radio" 
                value="T" 
                checked={tipoEstacao === 'T'}
                onChange={handleTipoChange} 
              />
              Automáticas
            </label>
            <label>
              <input 
                type="radio" 
                value="M" 
                checked={tipoEstacao === 'M'}
                onChange={handleTipoChange}
              />
              Manuais
            </label>
          </div>

          <input
            type="text"
            className="filtro-input"
            placeholder="Filtrar por nome, estado ou código..."
            value={filtro}
            onChange={handleFiltroChange}
          />
        </div>

        {/* Mostra a mensagem de carregamento ou a tabela */}
        {carregando ? (
          <p>Carregando dados...</p>
        ) : (
          <TabelaEstacoes estacoes={estacoesFiltradas} />
        )}
      </main>
    </div>
  );
}

export default PaginaInicial;