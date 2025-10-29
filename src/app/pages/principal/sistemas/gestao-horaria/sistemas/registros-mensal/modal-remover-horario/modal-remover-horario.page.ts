import { Component, Input, OnInit } from "@angular/core";
<<<<<<< HEAD
<<<<<<< HEAD
import { ModalController } from '@ionic/angular/standalone';
=======
import { ModalController } from "@ionic/angular";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
import { ModalController } from '@ionic/angular/standalone';
>>>>>>> 06f20607 (correção no import do modal)
import { RegistrosService } from "src/app/pages/principal/sistemas/gestao-horaria/services/registros.service";
import { Registro } from "src/app/pages/principal/sistemas/gestao-horaria/models/registro.model";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "app-modal-remover-horario",
  templateUrl: "./modal-remover-horario.page.html",
  styleUrls: ["./modal-remover-horario.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class ModalRemoverHorarioPage implements OnInit {
  @Input() id!: string;
  @Input() data!: string;
  registros: Registro[] = [];

  constructor(
    private modalCtrl: ModalController,
    private registrosService: RegistrosService
  ) {}

  ngOnInit() {
    this.registros = this.registrosService.getRegistrosByIdAndData(this.id, this.data);
  }

  fechar() {
    this.modalCtrl.dismiss(null, "cancel");
  }

  remover(registro: Registro) {
    this.modalCtrl.dismiss(registro, "confirm");
  }
}