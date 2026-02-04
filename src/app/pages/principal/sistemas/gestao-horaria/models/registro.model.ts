export interface Registro {
  id: string;
  nome: string;
  departamento: string;
  data: string;
  hora: string;
  maquina: string;
  tipo_ponto?: string; // ✅ novo campo
}