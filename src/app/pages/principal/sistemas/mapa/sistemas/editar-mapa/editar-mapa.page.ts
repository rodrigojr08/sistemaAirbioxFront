<<<<<<< HEAD
<<<<<<< HEAD
import { Component, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { DatePipe } from "@angular/common";
import { MapaSelecionadoPage } from "./mapa-selecionado/mapa-selecionado.page";
=======
import { Component, OnInit } from "@angular/core";
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
import { Component, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { DatePipe } from "@angular/common";
import { MapaSelecionadoPage } from "./mapa-selecionado/mapa-selecionado.page";
>>>>>>> 824ba258 (Finalização do sistema Mapa)

@Component({
  selector: "app-editar-mapa",
  templateUrl: "./editar-mapa.page.html",
  styleUrls: ["./editar-mapa.page.scss"],
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
  imports: [SHARED_IMPORTS, MapaSelecionadoPage],
  standalone: true,
})
export class EditarMapaPage implements OnInit {
  mapas: any;
  formData!: FormGroup;
  dateNow: any;
  botaoLimparFiltro: boolean = true;
  @Output() id_mapa: any;
  constructor(
    private formBuilder: FormBuilder,
    private service: MapaService,
  ) {}

  ionViewWillEnter() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarMapas();
    this.id_mapa = null;
  }

  ngOnInit() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarMapas();
  }

  criarForm() {
    this.formData = this.formBuilder.group({
      data: [this.dateNow],
      cidade: [null],
    });
  }

  buscarMapas() {
    this.service.buscarMapas().subscribe({
      next: (res: any) => {
        debugger;
<<<<<<< HEAD
        this.mapas = res;
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  selecionarMapa(id: any) {
    this.id_mapa = id;
  }

  setData(data: any) {
    const iso = data.detail.value as string;

    console.log("RAW value:", iso);
    console.log("slice(0,10):", iso?.substring(0, 10));
    const pgDate = iso?.substring(0, 10);
    this.formData.controls["data"].setValue(pgDate);
  }

  filtrarMapas() {
    this.service
      .buscarMapasComFiltro(
        this.formData.value.data,
        this.formData.value.cidade,
      )
      .subscribe({
        next: (res: any) => {
          debugger;
          this.mapas = res;
          this.botaoLimparFiltro = true;
        },
        error: (err: any) => {
          alert(err.error.error || "Erro ao filtrar");
        },
      });
  }

  limparFiltro() {
    this.buscarMapas();
    this.botaoLimparFiltro = false;
  }

  cancelaEdicao(dados: any) {
    if (dados) {
      this.id_mapa = null;
      this.limparFiltro();
    }
  }
=======
  imports: [SHARED_IMPORTS],
=======
  imports: [SHARED_IMPORTS, DatePipe, MapaSelecionadoPage],
>>>>>>> 824ba258 (Finalização do sistema Mapa)
  standalone: true,
})
export class EditarMapaPage implements OnInit {
  mapas: any;
  formData!: FormGroup;
  dateNow: any;
  botaoLimparFiltro: boolean = true;
  @Output() id_mapa: any;
  constructor(
    private formBuilder: FormBuilder,
    private service: MapaService,
<<<<<<< HEAD

<<<<<<< HEAD
  ngOnInit() {}
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
=======
>>>>>>> 3f2c539f (remoção de pipe de data do sistema mapa)
  ) {}

  ionViewWillEnter() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarMapas();
    this.id_mapa = null;
  }

  ngOnInit() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarMapas();
  }

  criarForm() {
    this.formData = this.formBuilder.group({
      data: [this.dateNow],
      cidade: [null],
    });
  }

  buscarMapas() {
    this.service.buscarMapas().subscribe({
      next: (res: any) => {
=======
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
        this.mapas = res;
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  selecionarMapa(id: any) {
    this.id_mapa = id;
  }

  setData(data: any) {
    const iso = data.detail.value as string;

    console.log("RAW value:", iso);
    console.log("slice(0,10):", iso?.substring(0, 10));
    const pgDate = iso?.substring(0, 10);
    this.formData.controls["data"].setValue(pgDate);
  }

  filtrarMapas() {
    this.service
      .buscarMapasComFiltro(
        this.formData.value.data,
        this.formData.value.cidade,
      )
      .subscribe({
        next: (res: any) => {
          debugger;
          this.mapas = res;
          this.botaoLimparFiltro = true;
        },
        error: (err: any) => {
          alert(err.error.error || "Erro ao filtrar");
        },
      });
  }

  limparFiltro() {
    this.buscarMapas();
    this.botaoLimparFiltro = false;
  }

  cancelaEdicao(dados: any) {
    if (dados) {
      this.id_mapa = null;
      this.limparFiltro();
    }
  }
>>>>>>> 824ba258 (Finalização do sistema Mapa)
}
