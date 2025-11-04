<<<<<<< HEAD
<<<<<<< HEAD
import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BuscarHorasService } from "../services/controle-de-horas.service";
import { FormatarSaldoPipe } from "src/app/pipes/formatar-saldo.pipe";
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
(pdfMake as any).vfs = pdfFonts;


@Component({
  selector: "app-geral",
  templateUrl: "./geral.page.html",
  styleUrls: ["./geral.page.scss"],
  imports: [SHARED_IMPORTS, FormatarSaldoPipe],
=======
import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from 'src/app/shared/shared-imports';
import { BuscarHorasService } from '../services/controle-de-horas.service';

@Component({
  selector: 'app-geral',
  templateUrl: './geral.page.html',
  styleUrls: ['./geral.page.scss'],
  imports: [SHARED_IMPORTS]
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
=======
import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BuscarHorasService } from "../services/controle-de-horas.service";
import { FormatarSaldoPipe } from "src/app/pipes/formatar-saldo.pipe";
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
(pdfMake as any).vfs = pdfFonts;


@Component({
  selector: "app-geral",
  templateUrl: "./geral.page.html",
  styleUrls: ["./geral.page.scss"],
<<<<<<< HEAD
  imports: [SHARED_IMPORTS],
>>>>>>> 194299bc (modificação para tipo ser select no relatorio de banco de horas)
=======
  imports: [SHARED_IMPORTS, FormatarSaldoPipe],
>>>>>>> 852c4335 (add sistema de controle de banco de horas)
})
export class GeralPage implements OnInit {
  funcionarios: any[] = [];
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
  mesAnoSelecionado = false;

=======
>>>>>>> 194299bc (modificação para tipo ser select no relatorio de banco de horas)
=======
  mesAnoSelecionado = false;

>>>>>>> 2f4622af (correção no html do relatorio banco de horas)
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
<<<<<<< HEAD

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
    this.service.buscarHorasFuncionarioGeral(mesEAno).subscribe({
      next: (res: any) => {
        this.funcionarios = res.data;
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

  enviarPeriodo() {
    this.mesAnoSelecionado = true;
    this.loadFuncionarios();
  }

gerarPdf() {
  if (!this.funcionarios || this.funcionarios.length === 0) {
    alert('Nenhum dado disponível para impressão.');
    return;
  }

  const header = {
    text: 'Controle de Banco de Horas Geral\n' + this.mesSelecionado + '/' + this.anoSelecionado,
    style: 'header',
    alignment: 'center',
    margin: [0, 0, 0, 20]
  };

  // 👇 força o tipo para any[] para poder usar color, bold etc
  const tableBody: any[] = [];

  // cabeçalho da tabela
  tableBody.push([
    { text: 'Funcionário', style: 'tableHeader' },
    { text: 'Status', style: 'tableHeader' },
    { text: 'Banco de Horas', style: 'tableHeader' }
  ]);

  this.funcionarios.forEach((f) => {
    const saldo = this.formatarSaldo(f.saldo_banco_final);
    const isPositivo =
      f.saldo_banco_final.hours >= 0 &&
      f.saldo_banco_final.minutes >= 0 &&
      f.saldo_banco_final.seconds >= 0;

    tableBody.push([
      { text: f.nome_funcionario, style: 'tableCell' },
      {
        text: isPositivo ? 'Positivas' : 'Negativas',
        color: isPositivo ? 'green' : 'red',
        bold: true,
        style: 'tableCell'
      },
      { text: saldo, style: 'tableCell' }
    ]);
  });

  const docDefinition: any = {
    pageSize: 'A4',
    pageMargins: [40, 60, 40, 40],
    content: [
      header,
      {
        table: {
          headerRows: 1,
          widths: ['*', 'auto', 'auto'],
          body: tableBody
        },
        layout: {
          fillColor: (rowIndex: number) => (rowIndex === 0 ? '#eeeeee' : null),
          hLineWidth: () => 0.5,
          vLineWidth: () => 0.5,
          hLineColor: () => '#cccccc',
          vLineColor: () => '#cccccc'
        }
      },
    ],
    styles: {
      header: {
        fontSize: 16,
        bold: true,
        margin: [0, 0, 0, 10]
      },
      tableHeader: {
        bold: true,
        fontSize: 11,
        color: 'black'
      },
      tableCell: {
        fontSize: 10
      },
      small: {
        fontSize: 9,
        italics: true,
        color: '#666'
      }
    }
  };

  pdfMake.createPdf(docDefinition).open();
}

  // Função auxiliar (mesmo pipe do HTML)
  formatarSaldo(saldo: any): string {
    if (!saldo) return '00:00:00';
    const h = Math.abs(saldo.hours || 0).toString().padStart(2, '0');
    const m = Math.abs(saldo.minutes || 0).toString().padStart(2, '0');
    const s = Math.abs(saldo.seconds || 0).toString().padStart(2, '0');
    const prefixo =
      saldo.hours < 0 || saldo.minutes < 0 || saldo.seconds < 0 ? '-' : '';
    return `${prefixo}${h}:${m}:${s}`;
=======
  constructor(private service: BuscarHorasService) { }
=======
>>>>>>> 194299bc (modificação para tipo ser select no relatorio de banco de horas)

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
    this.service.buscarHorasFuncionarioGeral(mesEAno).subscribe({
      next: (res: any) => {
        this.funcionarios = res.data;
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

<<<<<<< HEAD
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
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
  }

=======
>>>>>>> 7f91810f (finalização do sistema relatorio geral de banco de horas dos motoristas e alteração da geração de pdf do sistema gerar relatorio bacno de horas)
  enviarPeriodo() {
    this.mesAnoSelecionado = true;
    this.loadFuncionarios();
  }

gerarPdf() {
  if (!this.funcionarios || this.funcionarios.length === 0) {
    alert('Nenhum dado disponível para impressão.');
    return;
  }

  const header = {
    text: 'Controle de Banco de Horas Geral\n' + this.mesSelecionado + '/' + this.anoSelecionado,
    style: 'header',
    alignment: 'center',
    margin: [0, 0, 0, 20]
  };

  // 👇 força o tipo para any[] para poder usar color, bold etc
  const tableBody: any[] = [];

  // cabeçalho da tabela
  tableBody.push([
    { text: 'Funcionário', style: 'tableHeader' },
    { text: 'Status', style: 'tableHeader' },
    { text: 'Banco de Horas', style: 'tableHeader' }
  ]);

  this.funcionarios.forEach((f) => {
    const saldo = this.formatarSaldo(f.saldo_banco_final);
    const isPositivo =
      f.saldo_banco_final.hours >= 0 &&
      f.saldo_banco_final.minutes >= 0 &&
      f.saldo_banco_final.seconds >= 0;

    tableBody.push([
      { text: f.nome_funcionario, style: 'tableCell' },
      {
        text: isPositivo ? 'Positivas' : 'Negativas',
        color: isPositivo ? 'green' : 'red',
        bold: true,
        style: 'tableCell'
      },
      { text: saldo, style: 'tableCell' }
    ]);
  });

  const docDefinition: any = {
    pageSize: 'A4',
    pageMargins: [40, 60, 40, 40],
    content: [
      header,
      {
        table: {
          headerRows: 1,
          widths: ['*', 'auto', 'auto'],
          body: tableBody
        },
        layout: {
          fillColor: (rowIndex: number) => (rowIndex === 0 ? '#eeeeee' : null),
          hLineWidth: () => 0.5,
          vLineWidth: () => 0.5,
          hLineColor: () => '#cccccc',
          vLineColor: () => '#cccccc'
        }
      },
    ],
    styles: {
      header: {
        fontSize: 16,
        bold: true,
        margin: [0, 0, 0, 10]
      },
      tableHeader: {
        bold: true,
        fontSize: 11,
        color: 'black'
      },
      tableCell: {
        fontSize: 10
      },
      small: {
        fontSize: 9,
        italics: true,
        color: '#666'
      }
    }
  };

  pdfMake.createPdf(docDefinition).open();
}

  // Função auxiliar (mesmo pipe do HTML)
  formatarSaldo(saldo: any): string {
    if (!saldo) return '00:00:00';
    const h = Math.abs(saldo.hours || 0).toString().padStart(2, '0');
    const m = Math.abs(saldo.minutes || 0).toString().padStart(2, '0');
    const s = Math.abs(saldo.seconds || 0).toString().padStart(2, '0');
    const prefixo =
      saldo.hours < 0 || saldo.minutes < 0 || saldo.seconds < 0 ? '-' : '';
    return `${prefixo}${h}:${m}:${s}`;
  }
}
