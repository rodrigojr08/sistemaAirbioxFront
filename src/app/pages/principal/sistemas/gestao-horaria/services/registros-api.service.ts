import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { RegistroEnvio } from "../models/registro-api.model";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class RegistrosApiService {
  private apiUrl = `${environment.apiUrl}/registros`; // ajuste a URL

  constructor(private http: HttpClient) {}

  enviarRegistros(registros: RegistroEnvio[]): Observable<any> {
    return this.http.post(this.apiUrl, registros);
  }
}
