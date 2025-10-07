<<<<<<< HEAD
<<<<<<< HEAD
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
=======
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service'; // para pegar o token
import { Observable } from 'rxjs';
=======
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { AuthService } from "./auth.service"; // para pegar o token
import { Observable } from "rxjs";
import { Sistema } from "../models/sistema.model";
>>>>>>> 9db4f3cb (adição do primeiro sistema)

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
>>>>>>> 24579fb1 (alterações porem com erros)
  }

  getSistemasFilhos(parentId: number): Observable<Sistema[]> {
    debugger;
    return this.http.get<Sistema[]>(`${this.apiUrl}/${parentId}/filhos`, {
      headers: this.getAuthHeaders(),
      
    });
  }

  // Exemplo: rota protegida do sistema "register"
  acessarRegister(): Observable<any> {
<<<<<<< HEAD
    return this.http.get(`${this.apiUrl}/register`);
=======
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`,
    });
    return this.http.get(`${this.apiUrl}/register`, { headers });
>>>>>>> 24579fb1 (alterações porem com erros)
  }
}
