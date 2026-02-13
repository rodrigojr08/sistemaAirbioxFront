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
  buscarTabuleirosParaEditar(){
    return this.http.get(`${this.apiUrl}/tabuleiro/buscar-tabuleiros-para-editar`);
  }
  selecionarTabuleiroParaEditar(id: any){
    return this.http.get(`${this.apiUrl}/tabuleiro/selecionar-tabuleiro-para-editar/${id}`);
  }
  buscarPlacas(){
    return this.http.get(`${this.apiUrl}/veiculos/buscar-veiculos`);
  }
  buscarMotoristas(){
    return this.http.get(`${this.apiUrl}/motoristas/buscar-motoristas`);
  }
  buscarTodosTabuleiros(dados: any){
    return this.http.get(`${this.apiUrl}/tabuleiro/buscar-todos-tabuleiros`, {
      params: {
        data: dados.data ?? '',
        outros: dados.outros ?? '',
        page: dados.page,
        pageSize: dados.pageSize
      }
    })
  };
  selecionarTabuleiro(id: number){
    return this.http.get(`${this.apiUrl}/tabuleiro/selecionar-tabuleiro/${id}`);
  }
  salvarAlteracaoTabuleiro(dados: any){
    return this.http.put(`${this.apiUrl}/tabuleiro/salvar-alteracao-tabuleiro`, dados);
  }
  criarTabuleiro(data: any){
    return this.http.post(`${this.apiUrl}/tabuleiro/inserir-tabuleiro`, data);
  }
}
