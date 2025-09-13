// src/types/estacao.ts

// Esta interface descreve a estrutura de um objeto de estação,
// garantindo que nosso código sempre saiba quais campos esperar.
export interface Estacao {
  CD_OSCAR: string;
  DC_NOME: string;
  FL_CAPITAL: string;
  DT_FIM_OPERACAO: string | null;
  CD_SITUACAO: string;
  TP_ESTACAO: string;
  VL_LATITUDE: string;
  CD_WSI: string;
  CD_DISTRITO: string;
  VL_ALTITUDE: string;
  SG_ESTADO: string;
  SG_ENTIDADE: string;
  CD_ESTACAO: string;
  VL_LONGITUDE: string;
  DT_INICIO_OPERACAO: string;
}