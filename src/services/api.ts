// src/services/api.ts
import axios from 'axios';
import { Estacao } from '../types/estacao';

// URL base da API para buscar as estações.
const API_URL = 'https://apitempo.inmet.gov.br/estacoes';

/**
 * Função para buscar estações da API do INMET.
 * @param tipo 'T' para automáticas, 'M' para manuais.
 * @returns Uma Promise que resolve para um array de Estacao.
 */
export const getEstacoes = async (tipo: 'T' | 'M'): Promise<Estacao[]> => {
  try {
    // Faz a chamada GET para a API usando o tipo de estação.
    // Ex: https://apitempo.inmet.gov.br/estacoes/T
    const response = await axios.get<Estacao[]>(`${API_URL}/${tipo}`);
    
    // Retorna os dados da resposta, que é o array de estações.
    return response.data;
  } catch (error) {
    // Se ocorrer um erro na chamada, exibe no console e retorna um array vazio.
    console.error("Erro ao buscar as estações:", error);
    return [];
  }
};

// Observação: As outras chamadas da API que necessitam de token
// podem ser adicionadas aqui no futuro, seguindo um modelo parecido.
// Por exemplo:
/*
export const getDadosDiarios = async (dataInicial: string, dataFinal: string, codEstacao: string, token: string) => {
  const url = `https://apitempo.inmet.gov.br/token/estacao/diaria/${dataInicial}/${dataFinal}/${codEstacao}/${token}`;
  // ... lógica com axios ...
}
*/