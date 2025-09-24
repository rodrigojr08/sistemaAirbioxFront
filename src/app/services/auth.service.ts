import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { BehaviorSubject } from "rxjs";
import { Router } from "@angular/router";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = "http://localhost:3000/auth";
  private accessToken: string | null = null;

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

  setAccessToken(token: string) {
    this.accessToken = token;
    localStorage.setItem("accessToken", token);
  }

  getAccessToken() {
    return this.accessToken || localStorage.getItem("accessToken");
  }

  getProfile() {
    return this.http.get(`${this.apiUrl}/profile`);
  }

  refreshToken(token: string) {
    return this.http.post(`${this.apiUrl}/token`, { token });
  }

  logout() {
    this.accessToken = null;
    localStorage.removeItem("accessToken");
    this.router.navigate(["/login"]);
  }
  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return Date.now() < payload.exp * 1000; // true se ainda não expirou
    } catch {
      return false;
    }
  }
  hasPermission(systemId: string): boolean {
    // exemplo: pega do localStorage ou do token decodificado
    const permissions = JSON.parse(localStorage.getItem("permissions") || "[]");
    return permissions.includes(systemId);
  }
}
