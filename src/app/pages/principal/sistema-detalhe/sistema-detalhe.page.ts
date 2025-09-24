import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IonicModule } from "@ionic/angular";
import { ActivatedRoute, Router } from "@angular/router";
import { SistemasService } from "./../../../services/sistemas.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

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
    private router: Router
  ) {}

  ngOnInit() {
    this.parentId = Number(this.route.snapshot.paramMap.get("id"));

    this.sistemaService.getSistemasFilhos(this.parentId).subscribe({
      next: (res) => {
        console.log("📌 Sistemas filhos:", res);
        this.sistemasFilhos = res;
      },
      error: (err) => {
        console.error("❌ Erro ao carregar sistemas filhos:", err);
      },
    });
  }

  abrirSistema(sistema: Sistema) {
    if (sistema.rota) {
      this.router.navigate([sistema.rota]);
    }
  }
}