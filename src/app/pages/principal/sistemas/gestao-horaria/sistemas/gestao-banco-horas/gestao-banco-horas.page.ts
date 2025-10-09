import { Component, OnInit } from '@angular/core';
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: 'app-gestao-banco-horas',
  templateUrl: './gestao-banco-horas.page.html',
  styleUrls: ['./gestao-banco-horas.page.scss'],
  imports: [SHARED_IMPORTS]
})
export class GestaoBancoHorasPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
