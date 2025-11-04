import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class BuscarHorasService {
  private apiUrl = `${environment.apiUrl}`; // ajuste conforme seu backend

  constructor(private http: HttpClient) {}

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
  buscarHorasFuncionarioGeral(mesAno: string){
    return this.http.get(`${this.apiUrl}/controle-de-horas/geral?mesAno=${mesAno}`);
=======
  buscarHorasFuncionarioGeral(pag: number, limitPage: number){
    return this.http.get(`${this.apiUrl}/controle-de-horas/geral?page=${pag}&limit=${limitPage}`)
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
=======
  buscarHorasFuncionarioGeral(pag: number, limitPage: number, mesAno: string){
    return this.http.get(`${this.apiUrl}/controle-de-horas/geral?mesAno=${mesAno}&page=${pag}&limit=${limitPage}`);
>>>>>>> 852c4335 (add sistema de controle de banco de horas)
=======
  buscarHorasFuncionarioGeral(mesAno: string){
    return this.http.get(`${this.apiUrl}/controle-de-horas/geral?mesAno=${mesAno}`);
>>>>>>> 7f91810f (finalização do sistema relatorio geral de banco de horas dos motoristas e alteração da geração de pdf do sistema gerar relatorio bacno de horas)
  }  
}