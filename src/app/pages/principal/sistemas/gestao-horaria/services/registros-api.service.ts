import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class RegistrosApiService {
  private apiUrl = "http://localhost:3000/registros"; // ajuste conforme seu backend

  constructor(private http: HttpClient) {}

  // Envia 1 lote
  enviarRegistros(payload: any[]) {
    return this.http.post(`${this.apiUrl}`, payload);
  }

  // Envia em lotes de tamanho definido
  async enviarEmLotes(payload: any[], tamanhoLote: number = 500) {
    let totalInseridos = 0;

    for (let i = 0; i < payload.length; i += tamanhoLote) {
      const chunk = payload.slice(i, i + tamanhoLote);

      try {
        // usando firstValueFrom para await no HttpClient
        const res: any = await firstValueFrom(
          this.http.post(`${this.apiUrl}`, chunk)
        );

        if (res.sucesso) {
          totalInseridos += parseInt(res.inseridos || 0, 10);
          console.log(
            `✅ Lote ${i / tamanhoLote + 1} enviado com sucesso (${chunk.length} registros)`
          );
        } else {
          console.error(`❌ Falha no lote ${i / tamanhoLote + 1}`);
        }
      } catch (err) {
        console.error(`❌ Erro no lote ${i / tamanhoLote + 1}`, err);
      }
    }

    return totalInseridos;
  }
}