import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AdicionarGasModalPage } from "./adicionar-gas-modal/adicionar-gas-modal.page";
import { ModalController } from "@ionic/angular/standalone";
import { Router } from "@angular/router";

@Component({
  selector: "app-criar-mapa",
  templateUrl: "./criar-mapa.page.html",
  styleUrls: ["./criar-mapa.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class CriarMapaPage implements OnInit {
  qtd = 0;
  dataMapa?: string;
  gases: Gas[] = [];
  form!: FormGroup;
  dtOpen = false;
  tempData: string | null = null;
  dateNow: any;
  quantidadeTotal: number = 0;
  placa: any;
  motorista: any;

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
    this.buscarMotoristas();
    this.buscarPlacas();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [this.dateNow, Validators.required],
      cidade: ["", Validators.required],
      placa: ["",],
      motorista: ["",],
      dados: [[]],
      quantidade_total: [0],
    });
  }

  inc(item: any) {
    debugger;
    item.quantidade = (item.quantidade ?? 0) + 1;
    this.calcularQuantidadeTotal();
  }

  dec(item: any) {
    debugger;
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

  buscarGases() {
    debugger;
    this.service.buscarGases().subscribe((data: any) => {
      this.gases = data;
      this.gases = this.gases.map((g) => ({
        ...g,
        quantidade: g.quantidade ?? 0,
        observacao: g.observacao ?? "",
      }));
    });
  }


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

    buscarPlacas() {
    this.service.buscarPlacas().subscribe({
      next: (res) => {
        this.placa = res;
        this.placa.push({
          id: 0,
          placa: "SEM PLACA",
          marca_veiculo: null,
          nome_veiculo: null,
        });
      },
      error: (err) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  buscarMotoristas() {
    this.service.buscarMotoristas().subscribe({
      next: (res) => {
        this.motorista = res;
        this.motorista.push({
          id: 0,
          nome: "SEM MOTORISTA",
          cargo: "",
          email: "",
          usuario: "",
          ativo: true,
        });
      },
      error: (err) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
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
