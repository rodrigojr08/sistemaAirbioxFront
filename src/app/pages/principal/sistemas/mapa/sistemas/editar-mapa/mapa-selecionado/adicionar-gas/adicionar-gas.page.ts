import { Component, EventEmitter, OnInit, Output, output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../../../services/mapa.service";
import { ModalController } from "@ionic/angular/standalone";

@Component({
  selector: "app-adicionar-gas",
  templateUrl: "./adicionar-gas.page.html",
  styleUrls: ["./adicionar-gas.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class AdicionarGasPage implements OnInit {
  form!: FormGroup;
  unidadeMedida: any = [
    { id: 1, descricao: "Metros" },
    { id: 2, descricao: "Kg" },
  ];
  tipoCilindro: any = [
    { id: 1, descricao: "Ferro" },
    { id: 2, descricao: "Alumínio" },
  ];
  resultado: any;

  constructor(
    private modalCtrl: ModalController,
    private formBuilder: FormBuilder,
    private mapaService: MapaService,
  ) {}

  ngOnInit() {
    this.criarForm();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      tipo: [null, Validators.required],
      tamanho: [null, Validators.required],
      unidade_medida: [null, Validators.required],
      tipo_cilindro: [null, Validators.required],
    });
  }

  fechar() {
    this.modalCtrl.dismiss(null, "cancel");
  }

  salvar() {
    this.mapaService.inserirGas(this.form.value).subscribe({
      next: (data: any) => {
        this.resultado = data;
        alert("Inserido com Sucesso!");
        this.modalCtrl.dismiss(
          { gas: this.resultado, sucesso: true },
          "confirm",
        );
        debugger;
      },
      error: (err) => {
        alert("Erro ao inserir gás: " + err.message);
        this.modalCtrl.dismiss(null, "cancel");
      },
    });
  }
}
