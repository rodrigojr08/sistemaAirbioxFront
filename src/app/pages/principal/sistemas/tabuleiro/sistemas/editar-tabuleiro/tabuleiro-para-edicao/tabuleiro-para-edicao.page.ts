import { Component, Input, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { TabuleiroService } from "../../../services/tabuleiro.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-tabuleiro-para-edicao",
  templateUrl: "./tabuleiro-para-edicao.page.html",
  styleUrls: ["./tabuleiro-para-edicao.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class TabuleiroParaEdicaoPage implements OnInit {
  qtd = 0;
  dataMapa?: string;
  gases: Gas[] = [];
  @Input() idTabuleiro: number = 0;
  form!: FormGroup;
  dtOpen = false;
  tempData: string | null = null;
  placa: any;
  dateNow: any;
  quantidadeTotal: number = 0;
  motorista: any;
  bloquearPlacaMotorista: boolean = false;
  constructor(
    private service: TabuleiroService,
    private formBuilder: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit() {
    this.criarForm();
    this.buscarPlacas();
    this.buscarMotoristas();
    this.buscarTabuleiro();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      id: [null],
      id_carga_json: [null],
      data: [null, Validators.required],
      cidade: ["", Validators.required],
      placa: ["", Validators.required],
      motorista: ["", Validators.required],
      balcao: [false],
      venda_retorno: [null],
      dados: [[]],
      quantidade_total: [0],
    });
  }

  PlacaMotorista() {
    const bloqueia = this.form.get("balcao")?.value === true;
    this.bloquearPlacaMotorista = bloqueia;

    const vendaRetorno = this.form.get("venda_retorno");
    if (!vendaRetorno) return;

    if (bloqueia) {
      this.form.get("placa")?.setValue("SEM PLACA");
      this.form.get("motorista")?.setValue("SEM MOTORISTA");

      vendaRetorno.setValidators([Validators.required]);
    } else {
      vendaRetorno.clearValidators();
      vendaRetorno.setErrors(null);

      vendaRetorno.markAsUntouched();
      vendaRetorno.markAsPristine();
    }

    vendaRetorno.updateValueAndValidity({ emitEvent: false });
  }

  buscarPlacas() {
    this.service.buscarPlacas().subscribe({
      next: (res) => {
        this.placa = res;
        this.placa.push({
          id: 0,
          placa: "SEM PLACA",
          marca_veiculo: null,
          nome_veiculo: null,
        });
      },
      error: (err) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  buscarMotoristas() {
    this.service.buscarMotoristas().subscribe({
      next: (res) => {
        debugger;
        this.motorista = res;
        this.motorista.push({
          id: 0,
          nome: "SEM MOTORISTA",
          cargo: "",
          email: "",
          usuario: "",
          ativo: true,
        });
      },
      error: (err) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  buscarTabuleiro() {
    this.service.selecionarTabuleiroParaEditar(this.idTabuleiro).subscribe({
      next: (res: any) => {
        this.gases = res.dados;
        debugger;
        this.form.controls["id"].setValue(res.id);
        this.form.controls["data"].setValue(res.data);
        this.form.controls["cidade"].setValue(res.cidade);
        this.form.controls["placa"].setValue(res.placa);
        this.form.controls["motorista"].setValue(res.motorista);
        this.form.controls["balcao"].setValue(res.balcao);
        this.form.controls["venda_retorno"].setValue(
          res.id_status == 8 ? "Venda" : res.id_status == 9 ? "Retorno" : null,
        );
        this.form.controls["quantidade_total"].setValue(res.total);
        this.form.controls["id_carga_json"].setValue(res.id_carga_json);
        this.quantidadeTotal = res.total;
        this.PlacaMotorista();
      },
    });
  }

  inc(item: any) {
    item.quantidade = (item.quantidade ?? 0) + 1;
    this.calcularQuantidadeTotal();
  }

  dec(item: any) {
    const atual = item.quantidade ?? 0;
    item.quantidade = Math.max(0, atual - 1);
    this.calcularQuantidadeTotal();
  }

  calcularQuantidadeTotal() {
    this.quantidadeTotal = this.gases.reduce((total, gas) => {
      return total + (gas.quantidade ?? 0);
    }, 0);
    this.form.controls["quantidade_total"].setValue(this.quantidadeTotal);
  }

  setData(data: any) {
    const iso = data.detail.value as string;
    const pgDate = iso?.substring(0, 10);
    this.form.controls["data"].setValue(pgDate);
  }

  salvar() {
    this.form.controls["dados"].setValue(this.gases);
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const temAlgumaQuantidade = this.gases?.some(
      (g) => Number(g.quantidade) > 0,
    );

    if (!temAlgumaQuantidade) {
      alert(
        "Informe a quantidade de pelo menos 1 item antes de salvar o mapa.",
      );
      return;
    }

    this.service.salvarAlteracaoTabuleiro(this.form.value).subscribe({
      next: (res: any) => {
        alert("Tabuleiro alterado com sucesso!");
        this.router.navigate(["/sistema/tabuleiro"], {
          queryParams: { id: 32 },
        });
      },
      error: (err) => {
        alert(err?.error?.error ?? "Erro ao salvar.");
      },
    });
  }
}
