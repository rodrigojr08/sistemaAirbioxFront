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
  placa: any;
  dateNow: any;
  quantidadeTotal: number = 0;
  motorista: any;
  bloquearPlacaMotorista: boolean = false;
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
    this.buscarPlacas();
    this.buscarMotoristas();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [this.dateNow, Validators.required],
      cidade: ["", Validators.required],
      placa: ["", Validators.required],
      motorista: ["", Validators.required],
      balcao: [false],
      venda_retorno: [null],
      dados: [[]],
      quantidade_total: [0],
    });
  }

PlacaMotorista() {
  const bloqueia = this.form.get('balcao')?.value === true;
  this.bloquearPlacaMotorista = bloqueia;

  const vendaRetorno = this.form.get('venda_retorno');
  if (!vendaRetorno) return;

  if (bloqueia) {
    this.form.get('placa')?.setValue('SEM PLACA');
    this.form.get('motorista')?.setValue('SEM MOTORISTA');

    vendaRetorno.setValidators([Validators.required]);
  } else {
    vendaRetorno.clearValidators();
    vendaRetorno.setErrors(null);

    vendaRetorno.markAsUntouched();
    vendaRetorno.markAsPristine();

  }

  vendaRetorno.updateValueAndValidity({ emitEvent: false });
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

  criarTabuleiro() {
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
    this.service.criarTabuleiro(this.form.value).subscribe({
      next: (res) => {
        alert("Tabuleiro criado com sucesso!");
        this.router.navigate(["/sistema/tabuleiro"], {
          queryParams: { id: 32 },
        });
      },
      error: (err) => {
        alert(err.error.error || "Erro ao criar tabuleiro");
      },
    });
  }
}
