import { Component, OnInit } from "@angular/core";
<<<<<<< HEAD
<<<<<<< HEAD
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AdicionarGasModalPage } from "./adicionar-gas-modal/adicionar-gas-modal.page";
import { ModalController } from "@ionic/angular/standalone";
import { Router } from "@angular/router";
=======
import {
  IonHeader,
  IonSearchbar,
  IonDatetime,
  IonDatetimeButton,
  IonModal,
} from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AdicionarGasModalPage } from "./adicionar-gas-modal/adicionar-gas-modal.page";
import { ModalController } from "@ionic/angular/standalone";
import { Router } from "@angular/router";
>>>>>>> 824ba258 (Finalização do sistema Mapa)

@Component({
  selector: "app-criar-mapa",
  templateUrl: "./criar-mapa.page.html",
  styleUrls: ["./criar-mapa.page.scss"],
<<<<<<< HEAD
<<<<<<< HEAD
  imports: [SHARED_IMPORTS],
=======
  imports: [
    IonModal,
    IonDatetimeButton,
    IonDatetime,
    IonSearchbar,
    SHARED_IMPORTS,
  ],
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
  imports: [SHARED_IMPORTS],
>>>>>>> 824ba258 (Finalização do sistema Mapa)
  standalone: true,
})
export class CriarMapaPage implements OnInit {
  qtd = 0;
  dataMapa?: string;
  gases: Gas[] = [];
  form!: FormGroup;
  dtOpen = false;
  tempData: string | null = null;
<<<<<<< HEAD
<<<<<<< HEAD
  dateNow: any;
  quantidadeTotal: number = 0;
<<<<<<< HEAD

  constructor(
    private service: MapaService,
    private formBuilder: FormBuilder,
    private modalCtrl: ModalController,
    private router: Router,
  ) {}

  ionViewWillEnter() {
  }
  ngOnInit() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarGases();
=======
=======
  dateNow: any;
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)

  constructor(
    private service: MapaService,
    private formBuilder: FormBuilder,
    private modalCtrl: ModalController,
    private router: Router,
  ) {}

  ionViewWillEnter() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.buscarGases();
    this.criarForm();
<<<<<<< HEAD
    this.buscarMapa();
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
  }
  ngOnInit() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarGases();
>>>>>>> 824ba258 (Finalização do sistema Mapa)
  }

  criarForm() {
    this.form = this.formBuilder.group({
<<<<<<< HEAD
<<<<<<< HEAD
      data: [this.dateNow, Validators.required],
      cidade: ["", Validators.required],
      placa: ["",],
      motorista: ["",],
      dados: [[]],
      quantidade_total: [0],
<<<<<<< HEAD
=======
      data: ["", Validators.required],
=======
      data: [this.dateNow, Validators.required],
>>>>>>> 824ba258 (Finalização do sistema Mapa)
      cidade: ["", Validators.required],
      dados: [[]],
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
    });
  }

  inc(item: any) {
    debugger;
    item.quantidade = (item.quantidade ?? 0) + 1;
<<<<<<< HEAD
<<<<<<< HEAD
    this.calcularQuantidadeTotal();
=======
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
    this.calcularQuantidadeTotal();
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
  }

  dec(item: any) {
    debugger;
    const atual = item.quantidade ?? 0;
    item.quantidade = Math.max(0, atual - 1);
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
    this.calcularQuantidadeTotal();
  }

  calcularQuantidadeTotal() {
    this.quantidadeTotal = this.gases.reduce((total, gas) => {
      return total + (gas.quantidade ?? 0);
    }, 0);
    this.form.controls["quantidade_total"].setValue(this.quantidadeTotal);
  }

  buscarGases() {
    debugger;
    this.service.buscarGases().subscribe((data: any) => {
=======
  }

  buscarGases() {
    debugger;
<<<<<<< HEAD
    this.service.buscarHorasFuncionarioGeral().subscribe((data: any) => {
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
    this.service.buscarGases().subscribe((data: any) => {
>>>>>>> 824ba258 (Finalização do sistema Mapa)
      this.gases = data;
      this.gases = this.gases.map((g) => ({
        ...g,
        quantidade: g.quantidade ?? 0,
<<<<<<< HEAD
<<<<<<< HEAD
        observacao: g.observacao ?? "",
=======
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
        observacao: g.observacao ?? "",
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
      }));
    });
  }

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD

=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======

>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
  setData(data: any) {
    debugger;
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
    debugger;
  }

  salvar() {
    debugger;
    this.form.controls["dados"].setValue(this.gases);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }
    const temAlgumaQuantidade = this.gases?.some(
      (g) => Number(g.quantidade) > 0,
    );
    if (!temAlgumaQuantidade) {
      alert(
        "Informe a quantidade de pelo menos 1 item antes de salvar o mapa.",
      );
      return;
    }

    this.service.salvarNovoMapa(this.form.value).subscribe({
      next: (res: any) => {
        debugger;
        if (res.id > 0) {
          alert(res.mensagem);
          this.router.navigate(["/sistema/mapa"], {
            queryParams: { id: 28 },
          });
        }
      },
      error(err: any) {
        debugger;
        alert("Erro ao inserir mapa: " + err.message);
      },
    });
    debugger;
  }

  async adicionarGas() {
    const modal = await this.modalCtrl.create({
      component: AdicionarGasModalPage,
      backdropDismiss: false, // não fecha clicando fora
    });

    await modal.present();

    const { role } = await modal.onWillDismiss();

    if (role === "confirm") {
      this.buscarGases();
    }
  }
<<<<<<< HEAD
=======
  salvar() {}
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
}
