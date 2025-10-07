import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { AuthService } from "./auth.service"; // para pegar o token
import { Observable } from "rxjs";
import { Sistema } from "../models/sistema.model";

@Injectable({
  providedIn: "root",
})
export class SistemasService {
  private apiUrl = "http://localhost:3000/sistemas";

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`,
    });
  }

  // Lista apenas os sistemas permitidos para o usuário logado
  getSistemas(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`,
    });
    return this.http.get(this.apiUrl, { headers });
  }

  getSistemasFilhos(parentId: number): Observable<Sistema[]> {
    debugger;
    return this.http.get<Sistema[]>(`${this.apiUrl}/${parentId}/filhos`, {
      headers: this.getAuthHeaders(),
      
    });
  }

  // Exemplo: rota protegida do sistema "register"
  acessarRegister(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`,
    });
    return this.http.get(`${this.apiUrl}/register`, { headers });
  }
}
