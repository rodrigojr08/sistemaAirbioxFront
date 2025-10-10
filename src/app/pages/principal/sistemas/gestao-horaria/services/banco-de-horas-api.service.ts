import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class BancoDeHorasApiService {
   private apiUrl = `${environment.apiUrl}/banco-de-horas/funcionarios`;

   constructor(private http: HttpClient){}

   buscarFuncionarios(pag: number, limitPage: number){
    return this.http.get(`${this.apiUrl}/banco-de-horas/funcionarios?page=${pag}&limit=${limitPage}`)
   }

}
