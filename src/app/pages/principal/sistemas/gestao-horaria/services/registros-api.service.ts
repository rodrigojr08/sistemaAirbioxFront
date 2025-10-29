import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
<<<<<<< HEAD
<<<<<<< HEAD
import { firstValueFrom } from "rxjs";
<<<<<<< HEAD
=======
import { Observable } from "rxjs";
import { RegistroEnvio } from "../models/registro-api.model";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
import { environment } from "src/environments/environment";
=======
import { firstValueFrom } from "rxjs";
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======
import { environment } from "src/environments/environment";
>>>>>>> 41b9c3cd (correção environment)

@Injectable({
  providedIn: "root",
})
export class RegistrosApiService {
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 41b9c3cd (correção environment)
  private apiUrl = `${environment.apiUrl}`; // ajuste conforme seu backend

  constructor(private http: HttpClient) {}

  // Envia 1 lote
  enviarRegistros(payload: any[]) {
    return this.http.post(`${this.apiUrl}/registros`, payload);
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
=======
  private apiUrl = `${environment.apiUrl}/registros`; // ajuste a URL
=======
  private apiUrl = "http://localhost:3000/registros"; // ajuste conforme seu backend
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)

  constructor(private http: HttpClient) {}

  // Envia 1 lote
  enviarRegistros(payload: any[]) {
    return this.http.post(`${this.apiUrl}`, payload);
  }
<<<<<<< HEAD
}
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======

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
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
