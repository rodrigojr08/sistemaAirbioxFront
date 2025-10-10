import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "relatorio-banco",
  templateUrl: "./relatorio-banco.page.html",
  styleUrls: ["./relatorio-banco.page.scss"],
  imports: [SHARED_IMPORTS],
})
export class RelatorioBancoPage implements OnInit {
  meses = [
    { nome: "Jan", valor: 1 },
    { nome: "Fev", valor: 2 },
    { nome: "Mar", valor: 3 },
    { nome: "Abr", valor: 4 },
    { nome: "Mai", valor: 5 },
    { nome: "Jun", valor: 6 },
    { nome: "Jul", valor: 7 },
    { nome: "Aug", valor: 8 },
    { nome: "Set", valor: 9 },
    { nome: "Out", valor: 10 },
    { nome: "Nov", valor: 11 },
    { nome: "Des", valor: 12 },
  ];

  linhasMeses: any[] = [];
  mesSelecionado!: number;
  anoSelecionado = new Date().getFullYear();
  dataInicio!: string;
  dataFim!: string;
  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.organizarMeses();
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
  enviarPeriodo() {}
}
