import { HttpClient } from "@angular/common/http";
import { Component, Input, OnInit } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../../services/banco-de-horas-api.service";
import { DateTime } from "luxon";
import { LinhaTabela } from "../../../models/linha-tabela.model";
import { RegistroPonto } from "../../../models/registro-ponto.model";

@Component({
  selector: "relatorio-banco",
  templateUrl: "./relatorio-banco.page.html",
  styleUrls: ["./relatorio-banco.page.scss"],
  imports: [SHARED_IMPORTS],
})
export class RelatorioBancoPage implements OnInit {
  meses = [
    { nome: "Jan", valor: 1 },
    { nome: "Fev", valor: 2 },
    { nome: "Mar", valor: 3 },
    { nome: "Abr", valor: 4 },
    { nome: "Mai", valor: 5 },
    { nome: "Jun", valor: 6 },
    { nome: "Jul", valor: 7 },
    { nome: "Ago", valor: 8 },
    { nome: "Set", valor: 9 },
    { nome: "Out", valor: 10 },
    { nome: "Nov", valor: 11 },
    { nome: "Dez", valor: 12 },
  ];

  @Input() funcionario!: any;
  linhasMeses: any[] = [];
  linhas: any[] = [];
  mesSelecionado!: number;
  anoSelecionado = new Date().getFullYear();
  dataInicio!: string;
  dataFim!: string;
  mesAnoSelecionado: boolean = false;
  registros: any;
  constructor(
    private http: HttpClient,
    private service: BancoDeHorasApiService
  ) {}
  ngOnInit() {
    this.organizarMeses();
  }
  organizarMeses() {
    this.linhasMeses = [];
    for (let i = 0; i < this.meses.length; i += 3) {
      this.linhasMeses.push(this.meses.slice(i, i + 3));
    }
  }

  selecionarMes(mes: number) {
    this.mesSelecionado = mes;
  }

  alterarAno(delta: number) {
    this.anoSelecionado += delta;
  }

  enviarPeriodo() {
    this.mesAnoSelecionado = true;
    console.log("ano: ", this.anoSelecionado);
    console.log("mes: ", this.anoSelecionado);
    const idfunc = this.funcionario.id;
    debugger;
    this.service
      .buscarRegistroDePontoMes(
        idfunc,
        this.mesSelecionado,
        this.anoSelecionado
      )
      .subscribe({
        next: (res: any) => {
          this.registros = res;
          this.linhas = this.processarRegistros(this.registros);
          console.log("Linhas geradas:", this.linhas);
        },

        error: (err) => {
          alert(err.error?.erro || "Erro ao buscar informações no servidor!");
        },
      });
  }

  processarRegistros(registros: RegistroPonto[]): LinhaTabela[] {
    debugger;
    const dias: { [data: string]: LinhaTabela } = {};

    for (const reg of registros) {
      const dt = DateTime.fromISO(reg.data, { zone: "utc" }); // seu backend manda Z (UTC)
      const dia = dt.toFormat("yyyy-LL-dd"); // sempre string

      if (!dias[dia]) {
        dias[dia] = {
          data: dia,
          entrada: { hora: "", id: undefined },
          almoco: { hora: "", id: undefined },
          retorno: { hora: "", id: undefined },
          saida: { hora: "", id: undefined },
          observacao: "",
        };
      }

      if (reg.tipo_ponto == "Entrada") {
        dias[dia].entrada = { hora: reg.hora, id: reg.id };
      } else if (reg.tipo_ponto == "Saída Almoço") {
        dias[dia].almoco = { hora: reg.hora, id: reg.id };
      } else if (reg.tipo_ponto == "Retorno Almoço") {
        dias[dia].retorno = { hora: reg.hora, id: reg.id };
      } else if (reg.tipo_ponto == "Saída Final") {
        dias[dia].saida = { hora: reg.hora, id: reg.id };
      }
    }

    // Cálculo de total e banco de horas
    const linhas: LinhaTabela[] = Object.values(dias).map((linha) => {
      const parse = (h?: string) =>
        h ? DateTime.fromFormat(h, "HH:mm:ss") : null;

      const entrada = parse(linha.entrada?.hora);
      const almoco = parse(linha.almoco?.hora);
      const retorno = parse(linha.retorno?.hora);
      const saida = parse(linha.saida?.hora);

      let total = 0;
      if (entrada && almoco) total += almoco.diff(entrada, "seconds").seconds;
      if (retorno && saida) total += saida.diff(retorno, "seconds").seconds;

      const totalDur = DateTime.fromSeconds(total).toUTC();
      const totalStr = total > 0 ? totalDur.toFormat("HH:mm:ss") : "";

      const jornadaPadrao = 8 * 3600 + 48 * 60;
      const bancoSeg = total - jornadaPadrao;
      const bancoDur = DateTime.fromSeconds(Math.abs(bancoSeg)).toUTC();
      const bancoStr = bancoDur.toFormat("HH:mm:ss");

      linha.totalHoras = totalStr;
      linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStr;
      linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";

      return linha;
      debugger;
    });

    return linhas.sort((a, b) => (a.data > b.data ? 1 : -1));
    debugger;
  }

  abrirModalAdicionar(dados: any) {}

  salvarAlteracoes(dados: any) {}
}
