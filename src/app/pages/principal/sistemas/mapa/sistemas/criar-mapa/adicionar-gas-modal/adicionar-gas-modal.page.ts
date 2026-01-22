import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ModalController } from "@ionic/angular/standalone";
import { SistemasService } from "src/app/services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../../services/mapa.service";

@Component({
  selector: "app-adicionar-gas-modal",
  templateUrl: "./adicionar-gas-modal.page.html",
  styleUrls: ["./adicionar-gas-modal.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class AdicionarGasModalPage implements OnInit {
  form!: FormGroup;
  unidadeMedida: any = [{'id': 1, 'descricao': 'Metros'}, {'id': 2, 'descricao': 'Kg'}];
  tipoCilindro: any = [{'id': 1, 'descricao': 'Ferro'}, {'id': 2, 'descricao': 'Alumínio'}];
  resultado: any;

<<<<<<< HEAD
  constructor(private modalCtrl: ModalController, private formBuilder: FormBuilder, private mapaService: MapaService) {}
=======
  constructor(private modalCtrl: ModalController, private formBuilder: FormBuilder, private mapaService: MapaService,) {}
>>>>>>> 824ba258 (Finalização do sistema Mapa)

  ngOnInit() {
    this.criarForm();
  }

  criarForm(){
    this.form = this.formBuilder.group({
      tipo: [null, Validators.required],
      tamanho: [null, Validators.required],
      unidade_medida: [null, Validators.required],
      tipo_cilindro: [null, Validators.required]
    })
  }

  fechar() {
    this.modalCtrl.dismiss(null, "cancel");
  }

  salvar() {
    debugger;
    this.mapaService.inserirGas(this.form.value).subscribe({
      next: (data: any) => {
        this.resultado = data;
        debugger
        alert("Inserido com Sucesso!");
      },
      error: (err) => {
        debugger;
        alert("Erro ao inserir gás: " + err.message);
      }
    })
    this.modalCtrl.dismiss({}, "confirm");
  }

}
