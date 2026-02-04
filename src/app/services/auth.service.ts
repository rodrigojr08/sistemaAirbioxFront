import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private accessToken: string | null = localStorage.getItem("accessToken");

  constructor(private http: HttpClient, private router: Router) {}

  register(username: string, email: string, password: string) {
    return this.http.post(`${this.apiUrl}/register`, {
      username,
      email,
      password,
    });
  }

  login(username: string, password: string) {
    return this.http.post(`${this.apiUrl}/login`, { username, password });
  }

  buscarUsuarios(page: any, limit: any) {
    return this.http.get(`${this.apiUrl}/usuarios?page=${page}&limit=${limit}`);
  }
  resetarSenha(id: number) {
    return this.http.post(`${this.apiUrl}/reset-password/${id}`, {});
  }

  alterarSenha(dados: any) {
    return this.http.put(`${this.apiUrl}/change-password`, dados);
  }

  setAccessToken(token: string) {
    this.accessToken = token;
    localStorage.setItem("accessToken", token);
  }

  getAccessToken() {
    return this.accessToken || localStorage.getItem("accessToken");
  }

  refreshToken(token: string) {
    return this.http.post(`${this.apiUrl}/token`, { token });
  }

  getProfile() {
    return this.http.get(`${this.apiUrl}/profile`);
  }

  logout() {
    this.accessToken = null;
    localStorage.removeItem("accessToken");
    this.router.navigate(["/login"]);
  }

  // === Controle de Sessão ===
  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return Date.now() < payload.exp * 1000; // true se não expirou
    } catch {
      return false;
    }
  }

  // === Controle de Permissões ===
  hasPermission(systemId: string): boolean {
    const permissions = JSON.parse(localStorage.getItem("permissions") || "[]");
    return permissions.includes(systemId);
  }
}
