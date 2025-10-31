import { HorarioCampo } from "./horario-campo.model";

export interface LinhaTabela {
  data: string;
  diaSemana?: string;
  entrada?: HorarioCampo;
  almoco?: HorarioCampo;
  retorno?: HorarioCampo;
  saida?: HorarioCampo;
  totalHoras?: string;
  bancoHoras?: string;
  tipo?: string;
  observacao?: string;
}
