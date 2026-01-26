import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class MapaService {
  private apiUrl = `${environment.apiUrl}`; // ajuste conforme seu backend

  constructor(private http: HttpClient) {}

<<<<<<< HEAD
<<<<<<< HEAD
  buscarGases(){
    return this.http.get(`${this.apiUrl}/mapa/gases`);
  }  
  buscarGas(id_gas: any){
    return this.http.get(`${this.apiUrl}/mapa/buscar-gas/${id_gas}`);
  }
  inserirGas(dados: any){
    return this.http.post(`${this.apiUrl}/mapa/inserir-gas`, dados);
  }

  salvarNovoMapa(dados: any){
    return this.http.post(`${this.apiUrl}/mapa/inserir-mapa`, dados);
  }

  buscarMapas(){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas`);
  }

  buscarMapasConcluidos(){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas-concluidos`);
  }

    buscarMapasConcluidosComFiltro(data: any, cidade: any){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas-concluidos-filtro?data=${data}&cidade=${cidade}`);
  }

  buscarMapasComFiltro(data: any, cidade: any){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas-filtro?data=${data}&cidade=${cidade}`);
  }

  finalizarMapa(id: number){
    return this.http.put(`${this.apiUrl}/mapa/finalizar-mapa`, {id});
  }

  concluirMapa(id: number){
    return this.http.put(`${this.apiUrl}/mapa/concluir-mapa`, {id});
  }

  buscarMapa(id_mapa: any){
      return this.http.get(`${this.apiUrl}/mapa/buscar-mapa/${id_mapa}`);
  }

  atualizarMapa(id: number, dados: any) {
  return this.http.put(
    `${this.apiUrl}/mapa/atualizar-mapa/${id}`,
    dados
  );
}
=======
  buscarHorasFuncionarioGeral(){
    return this.http.get(`${this.apiUrl}/mapa/gases`);
  }  
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
  buscarGases(){
    return this.http.get(`${this.apiUrl}/mapa/gases`);
  }  
  buscarGas(id_gas: any){
    return this.http.get(`${this.apiUrl}/mapa/buscar-gas/${id_gas}`);
  }
  inserirGas(dados: any){
    return this.http.post(`${this.apiUrl}/mapa/inserir-gas`, dados);
  }

  salvarNovoMapa(dados: any){
    return this.http.post(`${this.apiUrl}/mapa/inserir-mapa`, dados);
  }

  buscarMapas(){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas`);
  }

  buscarMapasConcluidos(){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas-concluidos`);
  }

    buscarMapasConcluidosComFiltro(data: any, cidade: any){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas-concluidos-filtro?data=${data}&cidade=${cidade}`);
  }

  buscarMapasComFiltro(data: any, cidade: any){
    return this.http.get(`${this.apiUrl}/mapa/buscar-mapas-filtro?data=${data}&cidade=${cidade}`);
  }

  finalizarMapa(id: number){
    return this.http.put(`${this.apiUrl}/mapa/finalizar-mapa`, {id});
  }

  concluirMapa(id: number){
    return this.http.put(`${this.apiUrl}/mapa/concluir-mapa`, {id});
  }

  buscarMapa(id_mapa: any){
      return this.http.get(`${this.apiUrl}/mapa/buscar-mapa/${id_mapa}`);
  }

  atualizarMapa(id: number, dados: any) {
  return this.http.put(
    `${this.apiUrl}/mapa/atualizar-mapa/${id}`,
    dados
  );
}
>>>>>>> 824ba258 (Finalização do sistema Mapa)
}