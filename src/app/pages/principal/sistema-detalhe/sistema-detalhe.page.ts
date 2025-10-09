import { Component, OnInit } from "@angular/core";
<<<<<<< HEAD
<<<<<<< HEAD
import { ActivatedRoute, Router } from "@angular/router";
import { SistemasService } from "../../../services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { Sistema } from "./../../../models/sistema.model";
import { LoadingService } from "src/app/services/loading.service";
import { AlertController, IonAlert } from "@ionic/angular";
=======
import { CommonModule } from "@angular/common";
import { IonicModule } from "@ionic/angular";
import { ActivatedRoute, Router } from "@angular/router";
import { SistemasService } from "./../../../services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
>>>>>>> 24579fb1 (alterações porem com erros)
=======
import { ActivatedRoute, Router } from "@angular/router";
import { SistemasService } from "../../../services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { Sistema } from "./../../../models/sistema.model";
<<<<<<< HEAD
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
import { LoadingService } from "src/app/services/loading.service";
import { AlertController, IonAlert } from "@ionic/angular";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)

@Component({
  selector: "app-sistema-detalhe",
  templateUrl: "./sistema-detalhe.page.html",
  styleUrls: ["./sistema-detalhe.page.scss"],
  standalone: true,
  imports: [SHARED_IMPORTS],
})
export class SistemaDetalhePage implements OnInit {
  parentId!: number;
  sistemasFilhos: Sistema[] = [];

  constructor(
    private route: ActivatedRoute,
    private sistemaService: SistemasService,
<<<<<<< HEAD
<<<<<<< HEAD
    private router: Router,
    private loading: LoadingService,
    private alertCtrl: AlertController  
=======
    private router: Router
>>>>>>> 24579fb1 (alterações porem com erros)
=======
    private router: Router,
    private loading: LoadingService,
    private alertCtrl: AlertController  
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
  ) {}

  ngOnInit() {
    this.parentId = Number(this.route.snapshot.paramMap.get("id"));
<<<<<<< HEAD
<<<<<<< HEAD
    this.loading.show('Caregando...');
    this.sistemaService.getSistemasFilhos(this.parentId).subscribe({
      next: (res) => {
        this.loading.hide();
        this.sistemasFilhos = res;
      },
      error: (err) => {
        this.loading.hide();
        alert(err.error.error || 'Erro ao carregar');
=======

=======
    this.loading.show('Caregando...');
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
    this.sistemaService.getSistemasFilhos(this.parentId).subscribe({
      next: (res) => {
        this.loading.hide();
        this.sistemasFilhos = res;
      },
      error: (err) => {
<<<<<<< HEAD
        console.error("❌ Erro ao carregar sistemas filhos:", err);
>>>>>>> 24579fb1 (alterações porem com erros)
=======
        this.loading.hide();
        alert(err.error.error || 'Erro ao carregar');
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
      },
    });
  }

  abrirSistema(sistema: Sistema) {
    if (sistema.rota) {
      this.router.navigate([sistema.rota]);
    }
  }
}