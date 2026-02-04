export interface Sistema {
  id: number;
  parent_id?: number | null;
  tipo?: string;
  nome: string;
  rota?: string;
  icone?: string;
  cor?: string;
  descricao?: string;
}