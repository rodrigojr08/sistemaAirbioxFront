import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
<<<<<<< HEAD
<<<<<<< HEAD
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
  buscarRelatorioSalvo(idfunc: number, mes: number, ano: number) {
    return this.http.get(
      `${this.apiUrl}/banco-de-horas/buscar-relatorio-salvo`,
      {
        params: { idfunc, mes, ano },
      }
    );
  }
  excluirHorario(id: number) {
    return this.http.delete(`${this.apiUrl}/banco-de-horas/excluir-horario/${id}`);
  }
  atualizarRelatorio(payload: any) {
    return this.http.put(
      `${this.apiUrl}/banco-de-horas/atualizar-relatorio`,
      payload
    );
  }
  salvarRelatorio(payload: any) {
    return this.http.post(
      `${this.apiUrl}/banco-de-horas/salvar-relatorio`,
      payload
    );
  }
<<<<<<< HEAD
=======
  providedIn: 'root'
=======
  providedIn: "root",
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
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

<<<<<<< HEAD
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======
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
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
=======
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
}
