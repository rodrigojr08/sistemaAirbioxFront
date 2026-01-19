import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class MapaService {
  private apiUrl = `${environment.apiUrl}`; // ajuste conforme seu backend

  constructor(private http: HttpClient) {}

  buscarHorasFuncionarioGeral(){
    return this.http.get(`${this.apiUrl}/mapa/gases`);
  }  
}