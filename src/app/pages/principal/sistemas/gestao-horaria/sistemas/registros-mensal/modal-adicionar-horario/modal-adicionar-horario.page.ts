import { Component, OnInit, Input } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
<<<<<<< HEAD
<<<<<<< HEAD
import { ModalController } from '@ionic/angular/standalone';
=======
import { ModalController } from "@ionic/angular";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
import { ModalController } from '@ionic/angular/standalone';
>>>>>>> 06f20607 (correção no import do modal)

@Component({
  selector: "app-modal-adicionar-horario",
  templateUrl: "./modal-adicionar-horario.page.html",
  styleUrls: ["./modal-adicionar-horario.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class ModalAdicionarHorarioPage implements OnInit {
  @Input() id!: string;
  @Input() nome!: string;
  @Input() departamento!: string;
  @Input() data!: string;
  @Input() maquina!: string;

  form!: FormGroup;
  constructor(private fb: FormBuilder, private modalCtrl: ModalController) {}

  ngOnInit() {
    this.form = this.fb.group({
      nome: [this.nome || "", Validators.required],
      departamento: [this.departamento || "", Validators.required],
      data: [this.data || "", Validators.required],
      hora: ["", Validators.required],
      maquina: [this.maquina || "", Validators.required],
    });
  }

  fechar() {
    this.modalCtrl.dismiss(null, "cancel");
  }

  confirmar() {
    if (this.form.invalid) return;

    const registro = {
      id: this.id,
      ...this.form.value,
    };

    this.modalCtrl.dismiss(registro, "confirm");
  }
}
