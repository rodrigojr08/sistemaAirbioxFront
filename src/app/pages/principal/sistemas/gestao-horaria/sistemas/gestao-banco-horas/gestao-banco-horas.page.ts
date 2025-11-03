<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../services/banco-de-horas-api.service";
import { RelatorioBancoPage } from "./relatorio-banco/relatorio-banco.page";
import { RelatorioBancoVigiaPage } from "./relatorio-banco-vigia/relatorio-banco-vigia.page";
<<<<<<< HEAD

=======
>>>>>>> 4b910443 (acrescentando função de gerar relatorio com regras para os vigias no sistema gestão banco de horas)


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
<<<<<<< HEAD
=======
import { Component, OnInit } from '@angular/core';
import { IonHeader } from "@ionic/angular/standalone";
=======
import { Component, OnInit } from "@angular/core";
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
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
  @Input() idfunc!: number; 
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;
  relatorioAtivo: boolean = false;
  funcionario: any;

  constructor(private service: BancoDeHorasApiService) {}

  ngOnInit() {
    this.loadFuncionarios();
  }

<<<<<<< HEAD
<<<<<<< HEAD
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
  loadFuncionarios() {
=======
  loadFuncionarios() {debugger;
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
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
<<<<<<< HEAD
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======

  funcionarioSelecionado(func: any){
    debugger;
    this.funcionario = func;
    debugger;
    this.relatorioAtivo = true;
  }
<<<<<<< HEAD
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======

  fecharRelatorio(fechar: any){
    if (fechar){
      this.relatorioAtivo = false;
    }
  }
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
=======
>>>>>>> 4b910443 (acrescentando função de gerar relatorio com regras para os vigias no sistema gestão banco de horas)
}
