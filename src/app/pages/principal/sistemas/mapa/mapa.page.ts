import { Component, OnInit } from "@angular/core";
<<<<<<< HEAD
<<<<<<< HEAD
import { ActivatedRoute, Router } from "@angular/router";
=======
import { ActivatedRoute } from "@angular/router";
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
import { ActivatedRoute, Router } from "@angular/router";
>>>>>>> 824ba258 (Finalização do sistema Mapa)
import { IonHeader } from "@ionic/angular/standalone";
import { LoadingService } from "src/app/services/loading.service";
import { SistemasService } from "src/app/services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "app-mapa",
  templateUrl: "./mapa.page.html",
  styleUrls: ["./mapa.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class MapaPage implements OnInit {
<<<<<<< HEAD
<<<<<<< HEAD
  sistemas: any[] = [];
  idSistema!: any;
  constructor(
    private sistemasService: SistemasService,
    private route: ActivatedRoute,
    private loading: LoadingService,

  ) {}
=======
    sistemas: any[] = [];
  idSistema!: any;
  constructor(private sistemasService: SistemasService, private route: ActivatedRoute, private loading: LoadingService) {}
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
  sistemas: any[] = [];
  idSistema!: any;
  constructor(
    private sistemasService: SistemasService,
    private route: ActivatedRoute,
    private loading: LoadingService,

  ) {}
>>>>>>> 824ba258 (Finalização do sistema Mapa)

  ngOnInit() {
    this.idSistema = this.route.snapshot.queryParamMap.get("id");
    this.idSistema = Number(this.idSistema);
    this.loading.show("Carregando...");
    this.sistemasService.getSistemasFilhos(this.idSistema).subscribe({
      next: (res) => {
        this.loading.hide();
        this.sistemas = res;
      },
      error: (err) => {
        this.loading.hide();
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }
}
