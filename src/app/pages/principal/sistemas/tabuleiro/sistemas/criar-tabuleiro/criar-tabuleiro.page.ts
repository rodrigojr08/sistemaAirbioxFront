import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { IonHeader, ModalController } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { Router } from "@angular/router";
import { TabuleiroService } from "../../services/tabuleiro.service";
import { AdicionarGasModalPage } from "../../../tabuleiro/sistemas/criar-tabuleiro/adicionar-gas-modal/adicionar-gas-modal.page";

@Component({
  selector: "app-criar-tabuleiro",
  templateUrl: "./criar-tabuleiro.page.html",
  styleUrls: ["./criar-tabuleiro.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class CriarTabuleiroPage implements OnInit {
  qtd = 0;
  dataMapa?: string;
  gases: Gas[] = [];
  form!: FormGroup;
  dtOpen = false;
  tempData: string | null = null;
  dateNow: any;
  quantidadeTotal: number = 0;
  constructor(
    private service: TabuleiroService,
    private formBuilder: FormBuilder,
    private modalCtrl: ModalController,
    private router: Router,
  ) {}
  ionViewWillEnter() {}
  ngOnInit() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.buscarGases();
    this.criarForm();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [this.dateNow, Validators.required],
      cidade: ["", Validators.required],
      placa: [""],
      motorista: [""],
      dados: [[]],
      quantidade_total: [0],
    });
  }

  buscarGases() {
    this.service.buscarGases().subscribe((data: any) => {
      this.gases = data;
      this.gases = this.gases.map((g) => ({
        ...g,
        quantidade: g.quantidade ?? 0,
        observacao: g.observacao ?? "",
      }));
    });
  }

  inc(item: any) {
    item.quantidade = (item.quantidade ?? 0) + 1;
    this.calcularQuantidadeTotal();
  }

  dec(item: any) {
    const atual = item.quantidade ?? 0;
    item.quantidade = Math.max(0, atual - 1);
    this.calcularQuantidadeTotal();
  }

  calcularQuantidadeTotal() {
    this.quantidadeTotal = this.gases.reduce((total, gas) => {
      return total + (gas.quantidade ?? 0);
    }, 0);
    this.form.controls["quantidade_total"].setValue(this.quantidadeTotal);
  }

  setData(data: any) {
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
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
}
