import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ModalController } from "@ionic/angular/standalone";
import { TabuleiroService } from "../../../services/tabuleiro.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "app-adicionar-gas-modal",
  templateUrl: "./adicionar-gas-modal.page.html",
  styleUrls: ["./adicionar-gas-modal.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class AdicionarGasModalPage implements OnInit {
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
    private service: TabuleiroService,
  ) {}

  ngOnInit() {}

  criarForm() {
    this.form = this.formBuilder.group({
      tipo: [null, Validators.required],
      tamanho: [null, Validators.required],
      unidade_medida: [null, Validators.required],
      tipo_cilindro: [null, Validators.required],
    });
  }
}
