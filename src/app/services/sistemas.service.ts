import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service'; // para pegar o token
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SistemasService {
  private apiUrl = 'http://localhost:3000/sistemas';

  constructor(private http: HttpClient, private auth: AuthService) {}

  // Lista apenas os sistemas permitidos para o usuário logado
  getSistemas(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`
    });
    debugger;
    return this.http.get(this.apiUrl, { headers });
  }

  // Exemplo: rota protegida do sistema "register"
  acessarRegister(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.auth.getAccessToken()}`
    });
    return this.http.get(`${this.apiUrl}/register`, { headers });
  }
}