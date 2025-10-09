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
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Sistema } from "../models/sistema.model";
<<<<<<< HEAD
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
import { environment } from "src/environments/environment";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)

@Injectable({
  providedIn: "root",
})
export class SistemasService {
  private apiUrl = `${environment.apiUrl}/sistemas`; // <-- corrigido: não é /auth

  constructor(private http: HttpClient) {}

  // Lista apenas os sistemas permitidos para o usuário logado
<<<<<<< HEAD
  getSistemas(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`,
    });
    return this.http.get(this.apiUrl, { headers });
>>>>>>> 24579fb1 (alterações porem com erros)
=======
  getSistemas(): Observable<Sistema[]> {
    return this.http.get<Sistema[]>(this.apiUrl);
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
  }

  // Busca sistemas filhos
  getSistemasFilhos(parentId: number): Observable<Sistema[]> {
    return this.http.get<Sistema[]>(`${this.apiUrl}/${parentId}/filhos`);
  }

  // Exemplo: rota protegida do sistema "register"
  acessarRegister(): Observable<any> {
<<<<<<< HEAD
<<<<<<< HEAD
    return this.http.get(`${this.apiUrl}/register`);
=======
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`,
    });
    return this.http.get(`${this.apiUrl}/register`, { headers });
>>>>>>> 24579fb1 (alterações porem com erros)
=======
    return this.http.get(`${this.apiUrl}/register`);
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
  }
}