import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from 'src/app/shared/shared-imports';
import { BuscarHorasService } from '../services/controle-de-horas.service';

@Component({
  selector: 'app-geral',
  templateUrl: './geral.page.html',
  styleUrls: ['./geral.page.scss'],
  imports: [SHARED_IMPORTS]
})
export class GeralPage implements OnInit {
  funcionarios: any[] = [];
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;

  constructor(private service: BuscarHorasService) { }

  ngOnInit() {
  }

    loadFuncionarios() {debugger;
     this.service.buscarHorasFuncionarioGeral(this.page, this.limit).subscribe({
        next: (res: any) => {
          this.funcionarios = res.data;
          debugger;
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
