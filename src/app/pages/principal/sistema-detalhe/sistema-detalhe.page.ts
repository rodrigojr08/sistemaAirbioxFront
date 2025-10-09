import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { SistemasService } from "../../../services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { Sistema } from "./../../../models/sistema.model";
import { LoadingService } from "src/app/services/loading.service";
import { AlertController, IonAlert } from "@ionic/angular";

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
    private router: Router,
    private loading: LoadingService,
    private alertCtrl: AlertController  
  ) {}

  ngOnInit() {
    this.parentId = Number(this.route.snapshot.paramMap.get("id"));
    this.loading.show('Caregando...');
    this.sistemaService.getSistemasFilhos(this.parentId).subscribe({
      next: (res) => {
        this.loading.hide();
        this.sistemasFilhos = res;
      },
      error: (err) => {
        this.loading.hide();
        alert(err.error.error || 'Erro ao carregar');
      },
    });
  }

  abrirSistema(sistema: Sistema) {
    if (sistema.rota) {
      this.router.navigate([sistema.rota]);
    }
  }
}