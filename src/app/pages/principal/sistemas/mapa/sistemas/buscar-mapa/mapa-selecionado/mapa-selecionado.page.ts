import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { AlertController, IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../../services/mapa.service";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-mapa-selecionado-do-buscar",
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
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
      motorista: [null],
      placa: [null],
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
      motorista: [null,],
      placa: [null,],
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
=======
      motorista: [null],
      placa: [null],
>>>>>>> 71bbff41 (correção de conversao de data do sistema mapa)
      dados: [[]],
    });
  }

  buscarMapa() {
<<<<<<< HEAD
<<<<<<< HEAD
    this.service.buscarMapa(this.id_mapa).subscribe({
      next: (res: any) => {
        this.mapa = res;
        this.gases = this.mapa.dados;
        this.form.controls["data"].setValue(this.converterParaISO(this.mapa.data));
        this.form.controls["cidade"].setValue(this.mapa.cidade);
        this.form.controls["motorista"].setValue(this.mapa.motorista);
        this.form.controls["placa"].setValue(this.mapa.placa);
=======
    debugger;
=======
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
    this.service.buscarMapa(this.id_mapa).subscribe({
      next: (res: any) => {
        this.mapa = res;
        this.gases = this.mapa.dados;
        this.form.controls["data"].setValue(this.converterParaISO(this.mapa.data));
        this.form.controls["cidade"].setValue(this.mapa.cidade);
<<<<<<< HEAD
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
        this.form.controls["motorista"].setValue(this.mapa.motorista);
        this.form.controls["placa"].setValue(this.mapa.placa);
>>>>>>> 98c0d2a2 (finalização oe add campos placa, motorista e campo observação)
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 71bbff41 (correção de conversao de data do sistema mapa)
  converterParaISO(dataBR: string): string {
    const [dia, mes, ano] = dataBR.split("-");
    return `${ano}-${mes}-${dia}`;
  }

<<<<<<< HEAD
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
=======
>>>>>>> 71bbff41 (correção de conversao de data do sistema mapa)
  Voltar() {
    this.cancela_edicao.emit(true);
  }
}
