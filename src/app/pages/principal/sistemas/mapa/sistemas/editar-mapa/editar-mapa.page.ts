import { Component, OnInit } from "@angular/core";
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "app-editar-mapa",
  templateUrl: "./editar-mapa.page.html",
  styleUrls: ["./editar-mapa.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class EditarMapaPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
