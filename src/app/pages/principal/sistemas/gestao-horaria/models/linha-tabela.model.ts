<<<<<<< HEAD
<<<<<<< HEAD
import { HorarioCampo } from "./horario-campo.model";

export interface LinhaTabela {
  data: string;
  diaSemana?: string;
  entrada?: HorarioCampo;
  almoco?: HorarioCampo;
  retorno?: HorarioCampo;
  saida?: HorarioCampo;
=======
export interface LinhaTabela {
  data: string;
  diaSemana?: string;
  entrada?: { hora: string; id?: number };
  almoco?: { hora: string; id?: number };
  retorno?: { hora: string; id?: number };
  saida?: { hora: string; id?: number };
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======
import { HorarioCampo } from "./horario-campo.model";

export interface LinhaTabela {
  data: string;
  diaSemana?: string;
  entrada?: HorarioCampo;
  almoco?: HorarioCampo;
  retorno?: HorarioCampo;
  saida?: HorarioCampo;
>>>>>>> 922f7d47 (correção no input para aceitar segundos e alteração na forma  de como enviar alteração no horario ao backend)
  totalHoras?: string;
  bancoHoras?: string;
  tipo?: string;
  observacao?: string;
}
