export interface LinhaTabela {
  data: string;
  diaSemana?: string;
  entrada?: { hora: string; id?: number };
  almoco?: { hora: string; id?: number };
  retorno?: { hora: string; id?: number };
  saida?: { hora: string; id?: number };
  totalHoras?: string;
  bancoHoras?: string;
  tipo?: string;
  observacao?: string;
}
