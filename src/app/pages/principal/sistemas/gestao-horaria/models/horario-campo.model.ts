export interface HorarioCampo {
  hora: string;
  id?: number;
  horaAnterior?: string; // 👈 usada para detectar se o valor foi alterado
}