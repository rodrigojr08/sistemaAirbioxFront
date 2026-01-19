import { Component, OnInit } from "@angular/core";
import {
  IonHeader,
  IonSearchbar,
  IonDatetime,
  IonDatetimeButton,
  IonModal,
} from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-criar-mapa",
  templateUrl: "./criar-mapa.page.html",
  styleUrls: ["./criar-mapa.page.scss"],
  imports: [
    IonModal,
    IonDatetimeButton,
    IonDatetime,
    IonSearchbar,
    SHARED_IMPORTS,
  ],
  standalone: true,
})
export class CriarMapaPage implements OnInit {
  qtd = 0;
  dataMapa?: string;
  gases: Gas[] = [];
  form!: FormGroup;
  dtOpen = false;
  tempData: string | null = null;

  constructor(private service: MapaService, private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.criarForm();
    this.buscarMapa();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: ["", Validators.required],
      cidade: ["", Validators.required],
      dados: [[]],
    });
  }

  inc(item: any) {
    debugger;
    item.quantidade = (item.quantidade ?? 0) + 1;
  }

  dec(item: any) {
    debugger;
    const atual = item.quantidade ?? 0;
    item.quantidade = Math.max(0, atual - 1);
  }

  buscarMapa() {
    debugger;
    this.service.buscarHorasFuncionarioGeral().subscribe((data: any) => {
      this.gases = data;
      this.gases = this.gases.map((g) => ({
        ...g,
        quantidade: g.quantidade ?? 0,
      }));
    });
  }

  salvar() {}
}
