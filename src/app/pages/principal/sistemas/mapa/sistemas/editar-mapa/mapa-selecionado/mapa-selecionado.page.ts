import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../../services/mapa.service";
import { Router } from "@angular/router";
<<<<<<< HEAD
<<<<<<< HEAD
import { AlertController, ModalController } from "@ionic/angular/standalone";
import { AdicionarGasPage } from "../../editar-mapa/mapa-selecionado/adicionar-gas/adicionar-gas.page";
=======
import { AlertController } from "@ionic/angular/standalone";
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
import { AlertController, ModalController } from "@ionic/angular/standalone";
import { AdicionarGasPage } from "../../editar-mapa/mapa-selecionado/adicionar-gas/adicionar-gas.page";
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)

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
<<<<<<< HEAD
<<<<<<< HEAD
  quantidadeTotal: number = 0;
<<<<<<< HEAD
<<<<<<< HEAD
  finalizado: boolean = false;
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
  quantidadeTotal: number = 0;
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
=======
  finalizado: boolean = true;
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
=======
  finalizado: boolean = false;
>>>>>>> 2a44d969 (correção de regra)
  constructor(
    private service: MapaService,
    private formBuilder: FormBuilder,
    private router: Router,
    private alertCtrl: AlertController,
<<<<<<< HEAD
<<<<<<< HEAD
    private modalCtrl: ModalController,
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
    private modalCtrl: ModalController,
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
  ) {}

  ngOnInit() {
    this.criarForm();
    this.buscarMapa();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [null, Validators.required],
      cidade: [null, Validators.required],
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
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
=======
=======
      placa: [null,],
      motorista: [null,],
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
=======
      placa: [null],
      motorista: [null],
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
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
<<<<<<< HEAD
    debugger;
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
>>>>>>> b99ce23c (finalização das alterações corrigidas)
    this.service.buscarMapa(this.id_mapa).subscribe({
      next: (res: any) => {
        debugger;
        this.mapa = res;
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
        if (this.mapa.status?.toLowerCase().includes("finalizado")) {
          this.finalizado = true;
        } else {
          this.finalizado = false;
=======
        if(this.mapa.status?.toLowerCase().includes('finalizado')){
          this.finalizado = true;
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
        }
        else{
=======
        if (this.mapa.status?.toLowerCase().includes("finalizado")) {
          this.finalizado = true;
        } else {
>>>>>>> e4258a43 (correção conversão de data)
          this.finalizado = false;
        }
        this.gases = this.mapa.dados;
        this.gases.sort((a, b) =>
          a.tipo.localeCompare(b.tipo, "pt-BR", { sensitivity: "base" }),
        );
<<<<<<< HEAD
<<<<<<< HEAD
        this.form.controls["data"].setValue(this.converterParaISO(this.mapa.data));
        this.form.controls["cidade"].setValue(this.mapa.cidade);
        this.form.controls["placa"].setValue(this.mapa.placa);
        this.form.controls["motorista"].setValue(this.mapa.motorista);
<<<<<<< HEAD
        this.form.controls["quantidade_total"].setValue(
          this.mapa.quantidade_total,
        );
        this.quantidadeTotal = this.form.value.quantidade_total;
=======
        this.gases = this.mapa.dados;
        this.form.controls["data"].setValue(this.mapa.data);
        this.form.controls["cidade"].setValue(this.mapa.cidade);
<<<<<<< HEAD
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
        this.form.controls["placa"].setValue(this.mapa.placa);
        this.form.controls["motorista"].setValue(this.mapa.motorista);
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
=======
        this.form.controls["quantidade_total"].setValue(this.mapa.quantidade_total);
=======

        this.form.controls["data"].setValue(this.mapa.data);
=======
        this.form.controls["data"].setValue(this.converterParaISO(this.mapa.data));
>>>>>>> e4258a43 (correção conversão de data)
        this.form.controls["cidade"].setValue(this.mapa.cidade);
        this.form.controls["placa"].setValue(this.mapa.placa);
        this.form.controls["motorista"].setValue(this.mapa.motorista);
        this.form.controls["quantidade_total"].setValue(
          this.mapa.quantidade_total,
        );
>>>>>>> eff6ca82 (alteração do favicon e alteração nome do sistema)
        this.quantidadeTotal = this.form.value.quantidade_total;
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e4258a43 (correção conversão de data)
  converterParaISO(dataBR: string): string {
    const [dia, mes, ano] = dataBR.split("-");
    return `${ano}-${mes}-${dia}`;
  }

  setData(data: any) {
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
=======
  setData(data: any) {
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
<<<<<<< HEAD
    debugger;
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
>>>>>>> b99ce23c (finalização das alterações corrigidas)
  }

  salvarEdicao() {
    this.form.controls["dados"].setValue(this.gases);
    const payload = {
      data: this.form.value.data,
      cidade: this.form.value.cidade,
      dados: this.form.value.dados,
<<<<<<< HEAD
<<<<<<< HEAD
      placa: this.form.value.placa,
      motorista: this.form.value.motorista,
      quantidade_total: this.form.value.quantidade_total,
    };
=======
    };
    debugger;

>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
      placa: this.form.value.placa,
      motorista: this.form.value.motorista,
      quantidade_total: this.form.value.quantidade_total,
    };
>>>>>>> b99ce23c (finalização das alterações corrigidas)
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

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
  async confirmaAcaoConcluir(id: any) {
=======
    async confirmaAcaoConcluir(id: any) {
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
=======
  async confirmaAcaoConcluir(id: any) {
>>>>>>> e4258a43 (correção conversão de data)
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

<<<<<<< HEAD
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
>>>>>>> f619723b (finalização para visualizar mapas finalizados, e add do botão concluir no sistema de mapa)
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

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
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
<<<<<<< HEAD
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
>>>>>>> f8460890 (finalização das inclusões da função de somar quantidade total e correção da inclusao de novos gases no sistema mapa)
}
