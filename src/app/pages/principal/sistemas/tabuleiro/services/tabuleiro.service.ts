import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class TabuleiroService {
  private apiUrl = `${environment.apiUrl}`;
  constructor(private http: HttpClient) {}

  buscarGases() {
    return this.http.get(`${this.apiUrl}/mapa/gases`);
  }
  buscarPlacas(){
    return this.http.get(`${this.apiUrl}/veiculos/buscar-veiculos`);
  }
  buscarMotoristas(){
    return this.http.get(`${this.apiUrl}/motoristas/buscar-motoristas`);
  }
  criarTabuleiro(data: any){
    return this.http.post(`${this.apiUrl}/tabuleiro/inserir-tabuleiro`, data);
  }
}
