import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Sistema } from "../models/sistema.model";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class SistemasService {
  private apiUrl = `${environment.apiUrl}/sistemas`; // <-- corrigido: não é /auth

  constructor(private http: HttpClient) {}

  // Lista apenas os sistemas permitidos para o usuário logado
  getSistemas(): Observable<Sistema[]> {
    return this.http.get<Sistema[]>(this.apiUrl);
  }

  // Busca sistemas filhos
  getSistemasFilhos(parentId: number): Observable<Sistema[]> {
    return this.http.get<Sistema[]>(`${this.apiUrl}/${parentId}/filhos`);
  }

  // Exemplo: rota protegida do sistema "register"
  acessarRegister(): Observable<any> {
    return this.http.get(`${this.apiUrl}/register`);
  }
}