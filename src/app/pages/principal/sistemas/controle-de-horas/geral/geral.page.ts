import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BuscarHorasService } from "../services/controle-de-horas.service";
import { FormatarSaldoPipe } from "src/app/pipes/formatar-saldo.pipe";

@Component({
  selector: "app-geral",
  templateUrl: "./geral.page.html",
  styleUrls: ["./geral.page.scss"],
  imports: [SHARED_IMPORTS, FormatarSaldoPipe],
})
export class GeralPage implements OnInit {
  funcionarios: any[] = [];
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;

  mesAnoSelecionado = false;

  mesSelecionado!: number;
  anoSelecionado = new Date().getFullYear();
  linhasMeses: any[] = [];
  meses = [
    { nome: "Jan", valor: 1 },
    { nome: "Fev", valor: 2 },
    { nome: "Mar", valor: 3 },
    { nome: "Abr", valor: 4 },
    { nome: "Mai", valor: 5 },
    { nome: "Jun", valor: 6 },
    { nome: "Jul", valor: 7 },
    { nome: "Ago", valor: 8 },
    { nome: "Set", valor: 9 },
    { nome: "Out", valor: 10 },
    { nome: "Nov", valor: 11 },
    { nome: "Dez", valor: 12 },
  ];

  constructor(private service: BuscarHorasService) {}

  ngOnInit() {
    this.mesAnoSelecionado = false;
    this.organizarMeses();
  }

  ionViewWillEnter() {
    this.mesAnoSelecionado = false;
    this.mesSelecionado = undefined!;
    this.anoSelecionado = new Date().getFullYear();

    // opcional: resetar lista e paginação também, se quiser
    this.page = 1;
    this.funcionarios = [];
  }

  loadFuncionarios() {
    const mesEAno = this.anoSelecionado + '-' + this.mesSelecionado;
    this.service.buscarHorasFuncionarioGeral(this.page, this.limit, mesEAno).subscribe({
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

  organizarMeses() {
    this.linhasMeses = [];
    for (let i = 0; i < this.meses.length; i += 3) {
      this.linhasMeses.push(this.meses.slice(i, i + 3));
    }
  }

  selecionarMes(mes: number) {
    this.mesSelecionado = mes;
  }

  alterarAno(delta: number) {
    this.anoSelecionado += delta;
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

  enviarPeriodo() {
    this.mesAnoSelecionado = true;
    this.loadFuncionarios();
  }
}
