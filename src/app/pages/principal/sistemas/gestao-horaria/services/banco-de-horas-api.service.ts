import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class BancoDeHorasApiService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  buscarFuncionarios(pag: number, limitPage: number) {
    return this.http.get(
      `${this.apiUrl}/banco-de-horas/funcionarios?page=${pag}&limit=${limitPage}`
    );
  }

  buscarRegistroDePontoMes(idfunc: number, mes: number, ano: number) {
    return this.http.get(
      `${this.apiUrl}/banco-de-horas/registro-pontos?idfunc=${idfunc}&mes=${mes}&ano=${ano}`
    );
  }

  atualizarHorario(dados: { id: number; hora: string }) {
    return this.http.put(
      `${this.apiUrl}/banco-de-horas/atualizar-horario`,
      dados
    );
  }
  inserirHorario(dados: any) {
    return this.http.post(
      `${this.apiUrl}/banco-de-horas/inserir-horario`,
      dados
    );
  }
}
