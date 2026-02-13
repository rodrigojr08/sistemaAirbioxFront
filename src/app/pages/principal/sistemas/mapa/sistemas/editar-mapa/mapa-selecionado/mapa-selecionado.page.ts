import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../../services/mapa.service";
import { Router } from "@angular/router";
import { AlertController, ModalController } from "@ionic/angular/standalone";
import { AdicionarGasPage } from "../../editar-mapa/mapa-selecionado/adicionar-gas/adicionar-gas.page";

@Component({
  selector: "app-mapa-selecionado",
  templateUrl: "./mapa-selecionado.page.html",
  styleUrls: ["./mapa-selecionado.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class MapaSelecionadoPage implements OnInit {
  dataMapa?: string;
  gases: Gas[] = [];
  form!: FormGroup;
  mapa: any;
  dtOpen = false;
  tempData: string | null = null;
  @Input() id_mapa: any;
  @Output() cancela_edicao = new EventEmitter<boolean>();
  quantidadeTotal: number = 0;
  finalizado: boolean = false;
  placa: any;
  motorista: any;
  constructor(
    private service: MapaService,
    private formBuilder: FormBuilder,
    private router: Router,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
  ) {}

  ngOnInit() {
    this.criarForm();
    this.buscarMotoristas();
    this.buscarPlacas();
    this.buscarMapa();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [null, Validators.required],
      cidade: [null, Validators.required],
      placa: [null],
      motorista: [null],
      dados: [[]],
      quantidade_total: [0],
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

  buscarMapa() {
    this.service.buscarMapa(this.id_mapa).subscribe({
      next: (res: any) => {
        debugger;
        this.mapa = res;
        if (this.mapa.status?.toLowerCase().includes("finalizado")) {
          this.finalizado = true;
        } else {
          this.finalizado = false;
        }
        this.gases = this.mapa.dados;
        this.gases.sort((a, b) =>
          a.tipo.localeCompare(b.tipo, "pt-BR", { sensitivity: "base" }),
        );
        this.form.controls["data"].setValue(
          this.converterParaISO(this.mapa.data),
        );
        this.form.controls["cidade"].setValue(this.mapa.cidade);
        this.form.controls["placa"].setValue(this.mapa.placa);
        this.form.controls["motorista"].setValue(this.mapa.motorista);
        this.form.controls["quantidade_total"].setValue(
          this.mapa.quantidade_total,
        );
        this.quantidadeTotal = this.form.value.quantidade_total;
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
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

  converterParaISO(dataBR: string): string {
    const [dia, mes, ano] = dataBR.split("-");
    return `${ano}-${mes}-${dia}`;
  }

  setData(data: any) {
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
  }

  salvarEdicao() {
    this.form.controls["dados"].setValue(this.gases);
    const payload = {
      data: this.form.value.data,
      cidade: this.form.value.cidade,
      dados: this.form.value.dados,
      placa: this.form.value.placa,
      motorista: this.form.value.motorista,
      quantidade_total: this.form.value.quantidade_total,
    };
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

    this.service.atualizarMapa(this.id_mapa, payload).subscribe({
      next: (res) => {
        alert("Mapa Editado com Sucesso!");
        this.cancelarEdicao();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  async confirmaAcao(id: any) {
    const alert = await this.alertCtrl.create({
      header: "Confirmação",
      message:
        "Deseja realmente finalizar? Ao Finalizar não será possível editar o mapa novamente",
      buttons: [
        {
          text: "Não",
          role: "cancel",
          handler: () => {
            console.log("Usuário clicou em NÃO");
          },
        },
        {
          text: "Sim",
          handler: () => {
            console.log("Usuário clicou em SIM");
            this.finalizarMapa(id);
          },
        },
      ],
    });
    await alert.present();
  }

  async confirmaAcaoConcluir(id: any) {
    const alert = await this.alertCtrl.create({
      header: "Confirmação",
      message:
        "Deseja realmente conluir? Ao finalizar não será possível editar e o motorista não poderá visualizar o mapa novamente",
      buttons: [
        {
          text: "Não",
          role: "cancel",
          handler: () => {
            console.log("Usuário clicou em NÃO");
          },
        },
        {
          text: "Sim",
          handler: () => {
            console.log("Usuário clicou em SIM");
            this.concluirMapa(id);
          },
        },
      ],
    });
    await alert.present();
  }

  concluirMapa(id: any) {
    this.service.concluirMapa(id).subscribe({
      next: (res: any) => {
        alert("Mapa Concluído com Sucesso!");
        this.cancelarEdicao();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  finalizarMapa(id: any) {
    this.service.finalizarMapa(id).subscribe({
      next: (res: any) => {
        alert("Mapa Finalizado com Sucesso!");
        this.cancelarEdicao();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  cancelarEdicao() {
    this.cancela_edicao.emit(true);
  }

  calcularQuantidadeTotal() {
    this.quantidadeTotal = this.gases.reduce((total, gas) => {
      return total + (gas.quantidade ?? 0);
    }, 0);
    this.form.controls["quantidade_total"].setValue(this.quantidadeTotal);
  }

  async adicionarGas() {
    const modal = await this.modalCtrl.create({
      component: AdicionarGasPage,
      backdropDismiss: false, // não fecha clicando fora
    });

    await modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === "confirm") {
      this.buscarMapa();
    }
  }
}
