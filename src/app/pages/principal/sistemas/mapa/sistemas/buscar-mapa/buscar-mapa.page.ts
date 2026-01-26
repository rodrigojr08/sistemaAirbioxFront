import { Component, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { IonHeader } from "@ionic/angular/standalone";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MapaService } from "../../services/mapa.service";
import { MapaSelecionadoPage } from "./mapa-selecionado/mapa-selecionado.page";

@Component({
  selector: "app-buscar-mapa",
  templateUrl: "./buscar-mapa.page.html",
  styleUrls: ["./buscar-mapa.page.scss"],
  imports: [IonHeader, SHARED_IMPORTS, MapaSelecionadoPage],
  standalone: true,
})
export class BuscarMapaPage implements OnInit {
  mapas: any;
  formData!: FormGroup;
  dateNow: any;
  botaoLimparFiltro: boolean = false;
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
<<<<<<< HEAD
<<<<<<< HEAD
    this.service.buscarMapasConcluidos().subscribe({
=======
    this.service.buscarMapasFinalizados().subscribe({
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
    this.service.buscarMapasConcluidos().subscribe({
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
      next: (res: any) => {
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
    const pgDate = iso?.substring(0, 10);
    this.formData.controls["data"].setValue(pgDate);
  }

  filtrarMapas() {
    debugger;
    this.service
<<<<<<< HEAD
<<<<<<< HEAD
      .buscarMapasConcluidosComFiltro(
=======
      .buscarMapasFinalizadosComFiltro(
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
      .buscarMapasConcluidosComFiltro(
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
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
}
