import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../../services/mapa.service";
import { Router } from "@angular/router";
import { AlertController } from "@ionic/angular/standalone";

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
  constructor(
    private service: MapaService,
    private formBuilder: FormBuilder,
    private router: Router,
    private alertCtrl: AlertController,
  ) {}

  ngOnInit() {
    this.criarForm();
    this.buscarMapa();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [null, Validators.required],
      cidade: [null, Validators.required],
      placa: [null,],
      motorista: [null,],
      dados: [[]],
    });
  }
  inc(item: any) {
    debugger;
    item.quantidade = (item.quantidade ?? 0) + 1;
  }

  dec(item: any) {
    debugger;
    const atual = item.quantidade ?? 0;
    item.quantidade = Math.max(0, atual - 1);
  }

  buscarMapa() {
    debugger;
    this.service.buscarMapa(this.id_mapa).subscribe({
      next: (res: any) => {
        debugger;
        this.mapa = res;
        this.gases = this.mapa.dados;
        this.form.controls["data"].setValue(this.mapa.data);
        this.form.controls["cidade"].setValue(this.mapa.cidade);
        this.form.controls["placa"].setValue(this.mapa.placa);
        this.form.controls["motorista"].setValue(this.mapa.motorista);
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  setData(data: any) {
    debugger;
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
    debugger;
  }

  salvarEdicao() {
    this.form.controls["dados"].setValue(this.gases);
    const payload = {
      data: this.form.value.data,
      cidade: this.form.value.cidade,
      dados: this.form.value.dados,
    };
    debugger;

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

}
