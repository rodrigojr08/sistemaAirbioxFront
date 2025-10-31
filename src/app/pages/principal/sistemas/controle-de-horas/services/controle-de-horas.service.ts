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
  buscarHorasFuncionarioGeral(mesAno: string){
    return this.http.get(`${this.apiUrl}/controle-de-horas/geral?mesAno=${mesAno}`);
=======
  buscarHorasFuncionarioGeral(pag: number, limitPage: number){
    return this.http.get(`${this.apiUrl}/controle-de-horas/geral?page=${pag}&limit=${limitPage}`)
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
  }  
}