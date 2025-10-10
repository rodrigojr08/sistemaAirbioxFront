import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../services/banco-de-horas-api.service";
import { RelatorioBancoPage } from "./relatorio-banco/relatorio-banco.page";

@Component({
  selector: "app-gestao-banco-horas",
  templateUrl: "./gestao-banco-horas.page.html",
  styleUrls: ["./gestao-banco-horas.page.scss"],
  imports: [SHARED_IMPORTS, RelatorioBancoPage],
})
export class GestaoBancoHorasPage implements OnInit {
  funcionarios: any[] = [];
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;
  relatorioAtivo: boolean = true;

  constructor(private service: BancoDeHorasApiService) {}

  ngOnInit() {
    this.loadFuncionarios();
  }

  loadFuncionarios() {
     this.service.buscarFuncionarios(this.page, this.limit).subscribe({
        next: (res: any) => {
          this.funcionarios = res.data;
          this.totalPages = res.totalPages;
        },
        error: (err) => {
          console.error("Erro ao carregar funcionários", err);
        },
      });
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.loadFuncionarios();
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadFuncionarios();
    }
  }
}
