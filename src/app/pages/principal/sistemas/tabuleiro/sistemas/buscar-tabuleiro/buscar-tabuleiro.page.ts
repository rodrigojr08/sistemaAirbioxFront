import { Component, OnInit } from "@angular/core";
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "app-buscar-tabuleiro",
  templateUrl: "./buscar-tabuleiro.page.html",
  styleUrls: ["./buscar-tabuleiro.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class BuscarTabuleiroPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
