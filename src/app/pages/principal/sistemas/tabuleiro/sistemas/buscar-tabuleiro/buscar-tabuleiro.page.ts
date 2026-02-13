import { Component, OnInit } from "@angular/core";
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { TabuleiroService } from "../../services/tabuleiro.service";
import { FormBuilder, FormGroup } from "@angular/forms";
import { TabuleiroSelecionadoPage } from "./tabuleiro-selecionado/tabuleiro-selecionado.page";

@Component({
  selector: "app-buscar-tabuleiro",
  templateUrl: "./buscar-tabuleiro.page.html",
  styleUrls: ["./buscar-tabuleiro.page.scss"],
  imports: [SHARED_IMPORTS, TabuleiroSelecionadoPage],
  standalone: true,
})
export class BuscarTabuleiroPage implements OnInit {
  tabuleiros: any[] = [];
  id_tabuleiro: number = 0;
  tabuleiroSelecionado: boolean = false;
  form!: FormGroup;
  dateNow: any;
  page = 1;
  pageSize = 10;
  total = 0;
  totalPages = 0;
  status: any;
  constructor(
    private service: TabuleiroService,
    private formBuilder: FormBuilder,
  ) {}


  ngOnInit() {
    this.tabuleiroSelecionado = false;
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarTabuleirosSemFiltro();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      data: [this.dateNow],
      outros: [null],
      page: [1],
      pageSize: [10],
    });
  }
  buscar() {
    this.form.patchValue({
      page: this.page,
      pageSize: this.pageSize,
    });

    debugger;
    this.service.buscarTodosTabuleiros(this.form.value).subscribe({
      next: (res: any) => {
        this.tabuleiros = res.items ?? [];

        this.total = res.total ?? 0;
        this.totalPages = res.totalPages ?? 0;

        // garante que o front fique alinhado com o backend
        this.page = res.page ?? this.page;
        this.pageSize = res.pageSize ?? this.pageSize;
      },
      error: (err) => {
        console.log("Erro ao buscar tabuleiros", err);
      },
    });
  }

  buscarTabuleirosSemFiltro() {
    this.form.controls["data"].setValue(null);
    this.form.controls["outros"].setValue(null);

    this.page = 1;
    this.buscar();
  }

  buscarTabuleirosComFiltro() {
    this.page = 1; // sempre volta pra primeira página ao filtrar
    this.buscar();
  }

  limparFiltro() {
    this.form.controls["data"].setValue(null);
    this.form.controls["outros"].setValue(null);

    this.page = 1;
    this.buscar();
  }

  proximaPagina() {
    if (this.podeIrProxima) {
      this.page++;
      this.buscar();
    }
  }

  paginaAnterior() {
    if (this.podeIrAnterior) {
      this.page--;
      this.buscar();
    }
  }

  get podeIrProxima(): boolean {
    return this.page < this.totalPages;
  }

  get podeIrAnterior(): boolean {
    return this.page > 1;
  }

  recarregar() {
    this.buscarTabuleirosComFiltro();
  }

  setData(ev: any) {
    const iso = ev.detail.value as string;
    const pgDate = iso?.substring(0, 10);

    this.form.controls["data"].setValue(pgDate);
    this.buscarTabuleirosComFiltro(); // opcional: já filtra ao mudar data
  }

  tabSelecionado(id: number, status: any) {
    this.id_tabuleiro = id;
    this.status = status;
    this.tabuleiroSelecionado = true;
  }

  voltarPaginaAnterior(){
    this.tabuleiroSelecionado = false;
    this.id_tabuleiro = 0;
    this.status = null;
    this.buscarTabuleirosSemFiltro();
  }
}
