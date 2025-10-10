<<<<<<< HEAD
<<<<<<< HEAD
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../services/banco-de-horas-api.service";
import { RelatorioBancoPage } from "./relatorio-banco/relatorio-banco.page";
import { RelatorioBancoVigiaPage } from "./relatorio-banco-vigia/relatorio-banco-vigia.page";


@Component({
  selector: "app-gestao-banco-horas",
  templateUrl: "./gestao-banco-horas.page.html",
  styleUrls: ["./gestao-banco-horas.page.scss"],
  imports: [SHARED_IMPORTS, RelatorioBancoPage, RelatorioBancoVigiaPage],
})
export class GestaoBancoHorasPage implements OnInit {
  funcionarios: any[] = [];
  @Input() idfunc!: number; 
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;
  relatorioAtivo: boolean = false;
  relatorioAtivoVigia: boolean = false;
  funcionario: any;

  constructor(private service: BancoDeHorasApiService) {}

  ngOnInit() {
    this.loadFuncionarios();
  }

    ionViewWillEnter() {
    this.relatorioAtivo = false;
    this.relatorioAtivoVigia = false;
  }

  loadFuncionarios() {debugger;
     this.service.buscarFuncionarios(this.page, this.limit).subscribe({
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

  funcionarioSelecionado(func: any){
    debugger;
    if (!func.cargo || !func.cargo.trim().toLowerCase().includes('vigia')){
    this.funcionario = func;
    this.relatorioAtivo = true;
    }else
    {
    this.funcionario = func;
    this.relatorioAtivoVigia = true;
    }
  }

  fecharRelatorio(fechar: any){
    if (fechar){
      this.relatorioAtivo = false;
    }
  }
  fecharRelatorioVigia(fechar: any){
    if (fechar){
      this.relatorioAtivoVigia = false;
    }
  }
=======
import { Component, OnInit } from '@angular/core';
import { IonHeader } from "@ionic/angular/standalone";
=======
import { Component, OnInit } from "@angular/core";
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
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

<<<<<<< HEAD
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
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
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
}
