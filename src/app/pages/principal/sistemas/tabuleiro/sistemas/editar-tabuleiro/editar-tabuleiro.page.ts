import { Component, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { TabuleiroService } from "../../services/tabuleiro.service";
import { TabuleiroParaEdicaoPage } from "./tabuleiro-para-edicao/tabuleiro-para-edicao.page";
@Component({
  selector: "app-editar-tabuleiro",
  templateUrl: "./editar-tabuleiro.page.html",
  styleUrls: ["./editar-tabuleiro.page.scss"],
  imports: [SHARED_IMPORTS, TabuleiroParaEdicaoPage],
  standalone: true,
})
export class EditarTabuleiroPage implements OnInit {
  tabuleiros: any[] = [];
  id_tabuleiro: number = 0;
  tabuleiroSelecionado: boolean = false;
  constructor(private service: TabuleiroService) {}

  ionViewWillEnter() {
    this.tabuleiroSelecionado = false;
  }
  
  ngOnInit() {
    this.buscarTabuleiros();
  }

  buscarTabuleiros() {
    debugger;
    this.service.buscarTabuleirosParaEditar().subscribe({
      next: (res: any) => {
        debugger;
        this.tabuleiros = res;
      },
      error: (err) => {
        debugger;
        console.log("Erro ao buscar tabuleiros para editar", err);
      },
    });
  }

  tabSelecionado(id: any) {
    this.tabuleiroSelecionado = true;
    this.id_tabuleiro = id;
  }

  recarregar() {}
}
