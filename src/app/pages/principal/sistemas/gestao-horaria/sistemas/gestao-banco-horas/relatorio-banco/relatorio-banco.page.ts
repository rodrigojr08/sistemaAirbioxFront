import { HttpClient } from "@angular/common/http";
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../../services/banco-de-horas-api.service";
import { DateTime, Duration } from "luxon";
import { LinhaTabela } from "../../../models/linha-tabela.model";
import { RegistroPonto } from "../../../models/registro-ponto.model";
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
import { LoadingService } from "src/app/services/loading.service";
import { PageStateResetService } from "src/app/services/page-state-reset.service";
import { firstValueFrom } from "rxjs";
(pdfMake as any).vfs = pdfFonts;
=======
import { Component, OnInit } from "@angular/core";
=======
import { Component, Input, OnInit } from "@angular/core";
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../../services/banco-de-horas-api.service";
import { DateTime } from "luxon";
import { LinhaTabela } from "../../../models/linha-tabela.model";
import { RegistroPonto } from "../../../models/registro-ponto.model";
<<<<<<< HEAD

>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
import { LoadingService } from "src/app/services/loading.service";
import { PageStateResetService } from "src/app/services/page-state-reset.service";
(pdfMake as any).vfs = pdfFonts;
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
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
<<<<<<< HEAD
<<<<<<< HEAD
    { nome: "Ago", valor: 8 },
    { nome: "Set", valor: 9 },
    { nome: "Out", valor: 10 },
    { nome: "Nov", valor: 11 },
    { nome: "Dez", valor: 12 },
  ];

  @Input() funcionario!: any;
  @Output() fecharRelatorio = new EventEmitter<any>();
  linhasMeses: any[] = [];
  linhas: any[] = [];
=======
    { nome: "Aug", valor: 8 },
=======
    { nome: "Ago", valor: 8 },
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
    { nome: "Set", valor: 9 },
    { nome: "Out", valor: 10 },
    { nome: "Nov", valor: 11 },
    { nome: "Dez", valor: 12 },
  ];

  @Input() funcionario!: any;
  linhasMeses: any[] = [];
<<<<<<< HEAD
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======
  linhas: any[] = [];
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
  mesSelecionado!: number;
  anoSelecionado = new Date().getFullYear();
  dataInicio!: string;
  dataFim!: string;
<<<<<<< HEAD
<<<<<<< HEAD
  mesAnoSelecionado: boolean = false;
  registros: any;
  idRelatorioAtual: any;
  private recalculando = false;

  totalHaver: string = "00:00:00";
  totalHolerite: string = "00:00:00";
  totalCompensada: string = "00:00:00";
  totalBancoHoras: string = "00:00:00";
  totalBancoFinal: string = "00:00:00";
  horasHaverMesPassado: string = "00:00:00";
  tipo?: "Haver" | "Compensada" | "Falta" | "Holerite";

  constructor(
    private service: BancoDeHorasApiService,
    private loading: LoadingService,
    private resetService: PageStateResetService
  ) {}

  ionViewWillEnter() {
    this.mesAnoSelecionado = false;
    this.resetService.clear(this);
  }

  ngOnInit() {
    this.organizarMeses();
  }

=======
  constructor(private http: HttpClient) {}
=======
  mesAnoSelecionado: boolean = false;
  registros: any;
  idRelatorioAtual: any;
  private recalculando = false;

  totalHaver: string = "00:00:00";
  totalHolerite: string = "00:00:00";
  totalCompensada: string = "00:00:00";
  totalBancoHoras: string = "00:00:00";
  totalBancoFinal: string = "00:00:00";
  horasHaverMesPassado: string = "00:00:00";
  tipo?: "Haver" | "Compensada" | "Falta" | "Holerite";

  constructor(
    private service: BancoDeHorasApiService,
    private loading: LoadingService,
    private resetService: PageStateResetService
  ) {}
<<<<<<< HEAD
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
  ngOnInit() {
    this.organizarMeses();
  }
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======

  ionViewWillEnter() {
    this.resetService.clear(this);
  }

  ngOnInit() {
    this.organizarMeses();
  }

>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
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
<<<<<<< HEAD
<<<<<<< HEAD

  enviarPeriodo() {
    this.loading.show("Aguarde...");
    this.mesAnoSelecionado = true;
    const idfunc = this.funcionario.id;
    const mesReferencia = `${this.anoSelecionado}-${String(
      this.mesSelecionado
    ).padStart(2, "0")}`;

    // 1️⃣ Primeiro tenta buscar relatório salvo
    this.service
      .buscarRelatorioSalvo(idfunc, this.mesSelecionado, this.anoSelecionado)
      .subscribe({
        next: (res: any) => {
          debugger;
<<<<<<< HEAD
<<<<<<< HEAD
          console.log(res);
          if (res.encontrado && res.relatorio) {
<<<<<<< HEAD
            const json = res.relatorio.json_relatorio;

            this.linhas = json.linhas;
            this.idRelatorioAtual = res.relatorio.id;
            debugger;
            if (res.relatorio.horaHMesPassado == 0) {
              // mantém o valor anterior
              this.horasHaverMesPassado = this.horasHaverMesPassado;
            } else {
              this.horasHaverMesPassado = this.toHHMMSS(
                res.relatorio.horaHMesPassado
              );
              console.log("Horas mes passado: ", this.horasHaverMesPassado);
            }
            debugger;
            this.calcularTotaisGerais();
            this.loading.hide(); // salva para saber se vai atualizar
          } else {
            this.gerarRelatorioNovo(idfunc);
            this.loading.hide();
          }
        },
        error: (err) => {
          console.error("Erro ao verificar relatório salvo:", err);
          this.gerarRelatorioNovo(idfunc);
        },
      });
  }

  secondsToHHMMSS(totalSeconds: number): string {
    const sign = totalSeconds < 0 ? "-" : "";
    const abs = Math.abs(Math.trunc(totalSeconds));
    const hh = String(Math.floor(abs / 3600)).padStart(2, "0");
    const mm = String(Math.floor((abs % 3600) / 60)).padStart(2, "0");
    const ss = String(abs % 60).padStart(2, "0");
    return `${sign}${hh}:${mm}:${ss}`;
  }

  toHHMMSS(value: any): string {
    if (value == null || value === "") return "00:00:00";

    // Objeto {hours?, minutes?, seconds?}
    if (typeof value === "object") {
      const h = Number(value.hours ?? 0);
      const m = Number(value.minutes ?? 0);
      const s = Number(value.seconds ?? 0);
      const total = h * 3600 + m * 60 + s; // sinal resolvido pela soma
      return this.secondsToHHMMSS(total);
    }

    // Número: interpreta como segundos totais
    if (typeof value === "number") {
      return this.secondsToHHMMSS(value);
    }

    // String: "-HH:MM" ou "-HH:MM:SS"
    if (typeof value === "string") {
      const m1 = value.match(/^\s*(-)?(\d{1,2}):(\d{2})(?::(\d{2}))?\s*$/);
      if (m1) {
        const sign = m1[1] ? -1 : 1;
        const hh = parseInt(m1[2], 10);
        const mm = parseInt(m1[3], 10);
        const ss = m1[4] ? parseInt(m1[4], 10) : 0;
        const total = sign * (hh * 3600 + mm * 60 + ss);
        return this.secondsToHHMMSS(total);
      }

      // String só com horas inteiras (ex: "-7")
      const m2 = value.match(/^\s*(-?\d+)\s*$/);
      if (m2) {
        const total = parseInt(m2[1], 10) * 3600;
        return this.secondsToHHMMSS(total);
      }
    }

    return "00:00:00";
  }

  gerarRelatorioNovo(idfunc: number) {
=======

  enviarPeriodo() {
    this.loading.show("Aguarde...");
    this.mesAnoSelecionado = true;
    const idfunc = this.funcionario.id;
<<<<<<< HEAD
<<<<<<< HEAD
    debugger;
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
=======
    const mesReferencia = `${this.anoSelecionado}-${String(
      this.mesSelecionado
    ).padStart(2, "0")}`;

    // 1️⃣ Primeiro tenta buscar relatório salvo
    this.service
      .buscarRelatorioSalvo(idfunc, this.mesSelecionado, this.anoSelecionado)
      .subscribe({
        next: (res: any) => {
=======
>>>>>>> c39a96ce (correção para buscar banco de horas mes passado no sistema banco de hohras)
=======
          console.log(res);
>>>>>>> ad0bc6d9 (mudança de lugar do console.log)
          if (res.encontrado && res.relatorio) {

=======
>>>>>>> 633058ae (correção na formatação de horasMesPassado)
            const json = res.relatorio.json_relatorio;

            this.linhas = json.linhas;
            this.idRelatorioAtual = res.relatorio.id;
            debugger;
            if (res.relatorio.horaHMesPassado == 0) {
              // mantém o valor anterior
              this.horasHaverMesPassado = this.horasHaverMesPassado;
            } else {
              this.horasHaverMesPassado = this.toHHMMSS(
                res.relatorio.horaHMesPassado
              );
              console.log("Horas mes passado: ", this.horasHaverMesPassado);
            }
            debugger;
            this.calcularTotaisGerais();
            this.loading.hide(); // salva para saber se vai atualizar
          } else {
            this.gerarRelatorioNovo(idfunc);
            this.loading.hide();
          }
        },
        error: (err) => {
          console.error("Erro ao verificar relatório salvo:", err);
          this.gerarRelatorioNovo(idfunc);
        },
      });
  }

  secondsToHHMMSS(totalSeconds: number): string {
    const sign = totalSeconds < 0 ? "-" : "";
    const abs = Math.abs(Math.trunc(totalSeconds));
    const hh = String(Math.floor(abs / 3600)).padStart(2, "0");
    const mm = String(Math.floor((abs % 3600) / 60)).padStart(2, "0");
    const ss = String(abs % 60).padStart(2, "0");
    return `${sign}${hh}:${mm}:${ss}`;
  }

  toHHMMSS(value: any): string {
    if (value == null || value === "") return "00:00:00";

    // Objeto {hours?, minutes?, seconds?}
    if (typeof value === "object") {
      const h = Number(value.hours ?? 0);
      const m = Number(value.minutes ?? 0);
      const s = Number(value.seconds ?? 0);
      const total = h * 3600 + m * 60 + s; // sinal resolvido pela soma
      return this.secondsToHHMMSS(total);
    }

    // Número: interpreta como segundos totais
    if (typeof value === "number") {
      return this.secondsToHHMMSS(value);
    }

    // String: "-HH:MM" ou "-HH:MM:SS"
    if (typeof value === "string") {
      const m1 = value.match(/^\s*(-)?(\d{1,2}):(\d{2})(?::(\d{2}))?\s*$/);
      if (m1) {
        const sign = m1[1] ? -1 : 1;
        const hh = parseInt(m1[2], 10);
        const mm = parseInt(m1[3], 10);
        const ss = m1[4] ? parseInt(m1[4], 10) : 0;
        const total = sign * (hh * 3600 + mm * 60 + ss);
        return this.secondsToHHMMSS(total);
      }

      // String só com horas inteiras (ex: "-7")
      const m2 = value.match(/^\s*(-?\d+)\s*$/);
      if (m2) {
        const total = parseInt(m2[1], 10) * 3600;
        return this.secondsToHHMMSS(total);
      }
    }

    return "00:00:00";
  }

  gerarRelatorioNovo(idfunc: number) {
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
    this.service
      .buscarRegistroDePontoMes(
        idfunc,
        this.mesSelecionado,
        this.anoSelecionado
      )
      .subscribe({
        next: (res: any) => {
<<<<<<< HEAD
<<<<<<< HEAD
          this.registros = res.registros;
<<<<<<< HEAD
<<<<<<< HEAD
          debugger;
          if (res.horaHMesPassado == 0) {
            // mantém o valor anterior
            debugger;
            this.horasHaverMesPassado = this.horasHaverMesPassado;
          } else {
            debugger;
<<<<<<< HEAD
=======

          if (res.relatorio.horaHMesPassado == 0) {
=======
          debugger;
          if (res.horaHMesPassado == 0) {
>>>>>>> 14cfb98a (correção para buscar corretamente banco de horas anterior quando vai gerar novo relatorio)
            // mantém o valor anterior
            debugger;
            this.horasHaverMesPassado = this.horasHaverMesPassado;
          } else {
<<<<<<< HEAD
<<<<<<< HEAD
>>>>>>> 633058ae (correção na formatação de horasMesPassado)
            this.horasHaverMesPassado = this.toHHMMSS(res.horaHMesPassado);
=======
=======
            debugger;
>>>>>>> 14cfb98a (correção para buscar corretamente banco de horas anterior quando vai gerar novo relatorio)
            this.horasHaverMesPassado = this.toHHMMSS(
              res.horaHMesPassado
            );
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
=======
            this.horasHaverMesPassado = this.toHHMMSS(res.horaHMesPassado);
>>>>>>> 7f91810f (finalização do sistema relatorio geral de banco de horas dos motoristas e alteração da geração de pdf do sistema gerar relatorio bacno de horas)
          }
          this.linhas = this.processarRegistros(this.registros);
          this.calcularTotaisGerais();
        },
=======
          this.registros = res;
=======
          this.registros = res.registros;
          this.horasHaverMesPassado = res.horaHMesPassado == 0 ? this.horasHaverMesPassado : res.horaHMesPassado;
          debugger;
>>>>>>> c39a96ce (correção para buscar banco de horas mes passado no sistema banco de hohras)
          this.linhas = this.processarRegistros(this.registros);
          this.calcularTotaisGerais();
        },
<<<<<<< HEAD

>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
        error: (err) => {
          alert(err.error?.erro || "Erro ao buscar informações no servidor!");
        },
      });
  }

  processarRegistros(registros: RegistroPonto[]): LinhaTabela[] {
<<<<<<< HEAD
<<<<<<< HEAD
    const dias: { [data: string]: LinhaTabela } = {};

    // Helper: normaliza "HH:mm" -> "HH:mm:ss" (sem mexer nos outros campos)
    const toHHMMSS = (h?: string) => {
      if (!h) return "";
      // "H:mm" / "HH:mm" -> completa com :00
      if (/^\d{1,2}:\d{2}$/.test(h))
        return (h.length === 4 ? "0" + h : h) + ":00";
      // "H:mm:ss" -> pad à esquerda para HH:mm:ss
      if (/^\d{1,2}:\d{2}:\d{2}$/.test(h)) return h.length === 7 ? "0" + h : h;
      return h; // deixa como veio (caso já esteja OK)
    };

    // Parser flexível: aceita HH:mm e HH:mm:ss
    const parseFlexible = (h?: string) => {
      const s = toHHMMSS(h);
      if (!s) return null;
      const dt = DateTime.fromFormat(s, "HH:mm:ss", { zone: "utc" });
      return dt.isValid ? dt : null;
    };

    for (const reg of registros) {
      const dt = DateTime.fromISO(reg.data, { zone: "utc" });
      const dia = dt.toFormat("yyyy-LL-dd");
=======
    debugger;
=======
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
    const dias: { [data: string]: LinhaTabela } = {};

    for (const reg of registros) {
<<<<<<< HEAD
      const dt = DateTime.fromISO(reg.data, { zone: "utc" }); // seu backend manda Z (UTC)
      const dia = dt.toFormat("yyyy-LL-dd"); // sempre string
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======
      const dt = DateTime.fromISO(reg.data, { zone: "utc" });
      const dia = dt.toFormat("yyyy-LL-dd");
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)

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

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
      // Aqui não forçamos segundos ainda; só guardamos como veio
      if (reg.tipo_ponto === "Entrada")
        dias[dia].entrada = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Saída Almoço")
        dias[dia].almoco = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Retorno Almoço")
        dias[dia].retorno = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Saída Final")
        dias[dia].saida = { hora: reg.hora, id: reg.id };
    }

<<<<<<< HEAD
    const ano = this.anoSelecionado;
    const mes = this.mesSelecionado;
    const primeiroDia = DateTime.local(ano, mes, 1);
    const ultimoDia = primeiroDia.endOf("month");

    for (let d = primeiroDia; d <= ultimoDia; d = d.plus({ days: 1 })) {
      const chave = d.toFormat("yyyy-LL-dd");
      const ehSabadoOuDomingo = d.weekday >= 6;
      if (!ehSabadoOuDomingo || dias[chave]) {
        if (!dias[chave]) {
          dias[chave] = {
            data: chave,
            entrada: { hora: "", id: undefined },
            almoco: { hora: "", id: undefined },
            retorno: { hora: "", id: undefined },
            saida: { hora: "", id: undefined },
            observacao: "Falta",
          };
        }
      }
    }

    const JORNADA_PADRAO_SEG = 8 * 3600 + 48 * 60; // 08:48:00

    const linhas: LinhaTabela[] = Object.values(dias).map((linha) => {
      // Normaliza e parseia cada campo individualmente
      const entrada = parseFlexible(linha.entrada?.hora);
      const almoco = parseFlexible(linha.almoco?.hora);
      const retorno = parseFlexible(linha.retorno?.hora);
      const saida = parseFlexible(linha.saida?.hora);

      const dtDia = DateTime.fromISO(linha.data);
      const ehSabado = dtDia.weekday === 6;
=======
      if (reg.tipo_ponto == "Entrada") {
=======
      if (reg.tipo_ponto === "Entrada")
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
        dias[dia].entrada = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Saída Almoço")
        dias[dia].almoco = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Retorno Almoço")
        dias[dia].retorno = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Saída Final")
        dias[dia].saida = { hora: reg.hora, id: reg.id };
    }

    // --- 2️⃣ Gera dias do mês
=======
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
    const ano = this.anoSelecionado;
    const mes = this.mesSelecionado;
    const primeiroDia = DateTime.local(ano, mes, 1);
    const ultimoDia = primeiroDia.endOf("month");

    for (let d = primeiroDia; d <= ultimoDia; d = d.plus({ days: 1 })) {
      const chave = d.toFormat("yyyy-LL-dd");
      const ehSabadoOuDomingo = d.weekday >= 6;
      if (!ehSabadoOuDomingo || dias[chave]) {
        if (!dias[chave]) {
          dias[chave] = {
            data: chave,
            entrada: { hora: "", id: undefined },
            almoco: { hora: "", id: undefined },
            retorno: { hora: "", id: undefined },
            saida: { hora: "", id: undefined },
            observacao: "Falta",
          };
        }
      }
    }

    const JORNADA_PADRAO_SEG = 8 * 3600 + 48 * 60; // 08:48:00

    const linhas: LinhaTabela[] = Object.values(dias).map((linha) => {
      // Normaliza e parseia cada campo individualmente
      const entrada = parseFlexible(linha.entrada?.hora);
      const almoco = parseFlexible(linha.almoco?.hora);
      const retorno = parseFlexible(linha.retorno?.hora);
      const saida = parseFlexible(linha.saida?.hora);

      const dtDia = DateTime.fromISO(linha.data);
      const ehSabado = dtDia.weekday === 6;

<<<<<<< HEAD
      const entrada = parse(linha.entrada?.hora);
      const almoco = parse(linha.almoco?.hora);
      const retorno = parse(linha.retorno?.hora);
      const saida = parse(linha.saida?.hora);
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)

=======
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)
      let total = 0;
      if (entrada && almoco) total += almoco.diff(entrada, "seconds").seconds;
      if (retorno && saida) total += saida.diff(retorno, "seconds").seconds;

<<<<<<< HEAD
<<<<<<< HEAD
      // formata um "duracionômetro" HH:mm:ss a partir de segundos
      const fmtDur = (seg: number) =>
        DateTime.fromSeconds(Math.max(seg, 0)).toUTC().toFormat("HH:mm:ss");

      const totalStr = total > 0 ? fmtDur(total) : "";

      const bancoSeg = total - JORNADA_PADRAO_SEG;
      const bancoStrAbs = fmtDur(Math.abs(bancoSeg));

      if (total === 0) {
        linha.tipo = "Falta";
        linha.totalHoras = "";
        linha.bancoHoras = "-" + fmtDur(JORNADA_PADRAO_SEG);
      } else if (ehSabado) {
        linha.tipo = "Holerite";
        linha.totalHoras = totalStr;
        linha.bancoHoras = "+" + totalStr;
      } else {
        linha.totalHoras = totalStr;
        linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStrAbs;
        linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";
      }

      linha.diaSemana = dtDia.setLocale("pt-BR").toFormat("ccc");
      return linha;
    });

    return linhas.sort((a, b) => (a.data > b.data ? 1 : -1));
  }

<<<<<<< HEAD
<<<<<<< HEAD
  async recalcularLinha(linha: LinhaTabela) {
=======
 async recalcularLinha(linha: LinhaTabela) {
>>>>>>> 922f7d47 (correção no input para aceitar segundos e alteração na forma  de como enviar alteração no horario ao backend)
=======
  async recalcularLinha(linha: LinhaTabela) {
>>>>>>> 7f91810f (finalização do sistema relatorio geral de banco de horas dos motoristas e alteração da geração de pdf do sistema gerar relatorio bacno de horas)
    // Evita chamadas simultâneas (usuário clicando rápido entre campos)
    if (this.recalculando) return;
    this.recalculando = true;

    // 🔧 Normaliza "H:mm" → "HH:mm:00" / "H:mm:ss" → "HH:mm:ss"
<<<<<<< HEAD
    const toHHMMSS = (h?: string) => {
      if (!h) return "";
      if (/^\d{1,2}:\d{2}$/.test(h)) return h.padStart(5, "0") + ":00";
      if (/^\d{1,2}:\d{2}:\d{2}$/.test(h)) return h.padStart(8, "0");
      return h;
    };

    // 🧩 Parser flexível
    const parseFlexible = (h?: string) => {
      const s = toHHMMSS(h);
      if (!s) return null;
      const dt = DateTime.fromFormat(s, "HH:mm:ss", { zone: "utc" });
      return dt.isValid ? dt : null;
    };

    // ⏱️ Obtém as horas
    const entrada = parseFlexible(linha.entrada?.hora);
    const almoco = parseFlexible(linha.almoco?.hora);
    const retorno = parseFlexible(linha.retorno?.hora);
    const saida = parseFlexible(linha.saida?.hora);

    // 🕒 Cálculo total
    let total = 0;
    if (entrada && almoco) total += almoco.diff(entrada, "seconds").seconds;
    if (retorno && saida) total += saida.diff(retorno, "seconds").seconds;

    const fmtDur = (seg: number) =>
      DateTime.fromSeconds(Math.max(seg, 0)).toUTC().toFormat("HH:mm:ss");

    const totalStr = total > 0 ? fmtDur(total) : "";

    const JORNADA_PADRAO_SEG = 8 * 3600 + 48 * 60; // 08:48:00
    const bancoSeg = total - JORNADA_PADRAO_SEG;
    const bancoStr = fmtDur(Math.abs(bancoSeg));

    linha.totalHoras = totalStr;
    linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStr;
    linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";

    // 🔠 Mapeamento de campos
    const tipos = ["Entrada", "Saída Almoço", "Retorno Almoço", "Saída Final"];
    const campos = [linha.entrada, linha.almoco, linha.retorno, linha.saida];

    try {
      for (let i = 0; i < campos.length; i++) {
        const campo = campos[i];
        const tipo = tipos[i];
        if (!campo) continue;

        const horaNormalizada = toHHMMSS(campo.hora);

        // 🕵️ Só envia se o valor realmente mudou
        if (campo.horaAnterior === horaNormalizada) continue;

        // 🗑️ Caso tenha sido apagado e tinha ID → excluir
        if (!campo.hora && campo.id) {
          try {
            await firstValueFrom(this.service.excluirHorario(campo.id));
            campo.id = undefined;
          } catch (err) {
            console.error("Erro ao excluir horário:", err);
            alert("Erro ao excluir horário no servidor!");
          }
          continue;
        }

        if (!campo.hora) continue;

        const payload = {
          idfunc: this.funcionario.id,
          nome: this.funcionario.nome,
          data: linha.data,
          hora: horaNormalizada,
          tipo_ponto: tipo,
        };

        try {
          debugger;
          if (campo.id) {
            await firstValueFrom(
              this.service.atualizarHorario({
                id: campo.id,
                hora: horaNormalizada,
              })
            );
          } else {
            debugger;
            const res: any = await firstValueFrom(
              this.service.inserirHorario(payload)
            );
            campo.id = res.id;
          }

          // Atualiza valores locais
          campo.hora = horaNormalizada;
          campo.horaAnterior = horaNormalizada;
        } catch (err) {
          debugger;
          console.error("Erro ao salvar horário:", err);
        //  alert("Erro ao salvar horário no servidor!");
        }
      }

      // 🔄 Atualiza totais gerais no final
      this.calcularTotaisGerais();
    } catch (err) {
      console.error("Erro geral no recalcularLinha:", err);
      alert("Erro ao atualizar horários!");
    } finally {
      this.recalculando = false; // ✅ Libera para próxima execução
    }
  }

  private parseDuracaoSeg(valor: string): number {
    if (!valor) return 0;

    const s = valor.trim();

    // Detecta sinal
    const negativo = s.startsWith("-");

    // Remove sinal para parse puro
    const limpo = negativo ? s.substring(1) : s;

    const partes = limpo.split(":");

    if (partes.length < 2 || partes.length > 3) return 0;

    const h = Number(partes[0]);
    const m = Number(partes[1]);
    const sec = partes.length === 3 ? Number(partes[2]) : 0;

    if ([h, m, sec].some((x) => isNaN(x))) return 0;

    const total = h * 3600 + m * 60 + sec;

    return negativo ? -total : total;
  }

  calcularTotaisGerais() {
    if (
      this.funcionario?.cargo.trim().toLowerCase().includes("motorista") ||
      this.funcionario?.cargo.trim().toLowerCase().includes("t.i") || this.funcionario?.cargo.trim().toLowerCase().includes("faxineira") 
      || this.funcionario?.cargo.trim().toLowerCase().includes("assistente administrativa rh")
    ) {
      this.loading.hide();
      const LIMITE_HOLERITE_SEG = 1 * 3600 + 12 * 60; // 01:12:00

      let totalHaverSeg = 0; // positivos
      let totalCompSeg = 0; // manter NEGATIVO
      let totalHoleriteSeg = 0; // excedente dos positivos

      // 1) Soma das linhas do mês atual
      for (const linha of this.linhas) {
        const bancoStr = (linha.bancoHoras || "").trim();
        if (!bancoStr) continue;

        const seg = this.parseDuracaoSeg(bancoStr); // seu parser robusto
        if (seg < 0) {
          totalCompSeg += seg; // mantém negativo
        } else if (seg > 0) {
          totalHaverSeg += seg;
          const excedente = Math.max(0, seg - LIMITE_HOLERITE_SEG);
          totalHoleriteSeg += excedente;
        }
      }

      // 2) Saldo do mês passado (usar parser de DURAÇÃO, não DateTime)
      const baseSeg = this.parseDuracaoSeg(
        this.horasHaverMesPassado || "00:00:00"
      );

      // 3) Regras que você pediu
      debugger;
      const totalHaverInclBaseSeg =
        baseSeg > 0 ? totalHaverSeg + baseSeg : totalHaverSeg;
      debugger;
      const totalCompInclBaseSeg =
        baseSeg < 0 ? totalCompSeg + baseSeg : totalCompSeg;
      debugger;
      // 4) Formatações (Duration para não “virar” em 24h)
      this.totalHaver = this.formatDuracaoHHMMSS(totalHaverInclBaseSeg);
      this.totalCompensada =
        totalCompInclBaseSeg < 0
          ? "-" + this.formatDuracaoHHMMSS(Math.abs(totalCompInclBaseSeg))
          : this.formatDuracaoHHMMSS(0);
      this.totalHolerite = this.formatDuracaoHHMMSS(totalHoleriteSeg);

      // 5) Banco parcial e final
      var bancoSeg = null;
      debugger;
      if (baseSeg > 0) {
        bancoSeg = totalHaverInclBaseSeg - totalHoleriteSeg;
      } else {
        bancoSeg = totalHaverInclBaseSeg - totalHoleriteSeg;
      }
      const bancoFinalSeg = bancoSeg + totalCompInclBaseSeg; // comp é negativo → reduz

      this.totalBancoHoras =
        (bancoSeg >= 0 ? "+" : "-") +
        this.formatDuracaoHHMMSS(Math.abs(bancoSeg));
      this.totalBancoFinal =
        (bancoFinalSeg >= 0 ? "+" : "-") +
        this.formatDuracaoHHMMSS(Math.abs(bancoFinalSeg));
    } else {
      this.loading.hide();

      // 1) Total de horas no holerite = todas as horas trabalhadas no sábado
      let totalHoleriteSeg = 0;

      for (const linha of this.linhas) {
        const bancoStr = (linha.bancoHoras || "").trim();
        if (!bancoStr) continue;

        const seg = this.parseDuracaoSeg(bancoStr); // já existe no seu código
        if (!seg || seg <= 0) continue; // ignora negativas e zero

        // 👉 aqui usamos diretamente Luxon para a data
        // se a data vem como "2025-10-18"
        const data = DateTime.fromISO(linha.data);

        // Luxon: 1 = segunda, ..., 6 = sábado, 7 = domingo
        if (data.isValid && data.weekday === 6) {
          totalHoleriteSeg += seg;
        }
      }

      // 2) Saldo do mês anterior (mantém regra antiga)
      const baseSeg = this.parseDuracaoSeg(
        this.horasHaverMesPassado || "00:00:00"
      );

      // 3) Totais antigos que não são mais usados
      this.totalHaver = this.formatDuracaoHHMMSS(0);
      this.totalCompensada = this.formatDuracaoHHMMSS(0);

      // 4) Horas no holerite = só o que veio de sábado
      this.totalHolerite = this.formatDuracaoHHMMSS(totalHoleriteSeg);

      // 5) Banco final = simplesmente o saldo do mês anterior
      const sinal = baseSeg >= 0 ? "+" : "-";
      const saldoFormatado = this.formatDuracaoHHMMSS(Math.abs(baseSeg));

      // Se você ainda exibe os dois campos, pode manter assim:
      this.totalBancoHoras = `${sinal}${saldoFormatado}`;
      this.totalBancoFinal = `${sinal}${saldoFormatado}`;
    }
  }

  // helper de formatação (coloque fora da função)
  formatDuracaoHHMMSS(totalSeg: number): string {
    return Duration.fromObject({ seconds: totalSeg })
      .shiftTo("hours", "minutes", "seconds")
      .toFormat("hh:mm:ss", { floor: true });
  }

  atualizarTipo(linha: LinhaTabela) {
    if (!linha.bancoHoras) return;

    let valor = linha.bancoHoras.trim();
    if (!valor.startsWith("+") && !valor.startsWith("-")) {
      const dt = DateTime.fromFormat(valor, "HH:mm:ss");
      if (!dt.isValid) return;
      linha.tipo = "Haver";
      valor = "+" + valor;
    } else {
      linha.tipo = valor.startsWith("+") ? "Haver" : "Compensada";
    }

    linha.bancoHoras = valor;
    this.calcularTotaisGerais();
  }

  atualizarTipoManual(linha: LinhaTabela) {}

  salvarRelatorio() {
    this.loading.show("Salvando, Aguarde...");
    const payload = {
      id: this.idRelatorioAtual, // pode ser undefined
      idfunc: this.funcionario.id,
      nomeFuncionario: this.funcionario.nome,
      jsonRelatorio: {
        funcionario: this.funcionario.nome,
        mes: `${this.anoSelecionado}-${String(this.mesSelecionado).padStart(
          2,
          "0"
        )}`,
        linhas: this.linhas,
        totais: {
          totalHaver: this.totalHaver,
          totalCompensada: this.totalCompensada,
          totalBancoFinal: this.totalBancoFinal,
        },
      },
      saldoBancoFinal: this.totalBancoFinal,
      horasPagasHolerite: this.totalHolerite,
      mesReferencia: `${this.anoSelecionado}-${String(
        this.mesSelecionado
      ).padStart(2, "0")}`,
    };

    if (this.idRelatorioAtual) {
      // atualizar
      this.service.atualizarRelatorio(payload).subscribe({
        next: () => {
          this.loading.hide();
          alert("✅ Relatório atualizado com sucesso!");
          this.fecharRelatorio.emit(true);
          return;
        },
        error: (err) => {
          this.loading.hide();
          alert("Erro ao atualizar relatório: " + err.message);
        },
      });
    } else {
      // salvar novo
      this.service.salvarRelatorio(payload).subscribe({
        next: (res: any) => {
          this.loading.hide();
          alert("Relatório salvo com sucesso!");
          this.idRelatorioAtual = res.id;
          this.fecharRelatorio.emit(true);
          return;
        },
        error: (err) => {
          this.loading.hide();
          alert("Erro ao salvar relatório: " + err.message);
        },
      });
    }
  }

  gerarPdfRelatorio() {
    if (
      this.funcionario?.cargo.trim().toLowerCase().includes("motorista") ||
      this.funcionario?.cargo.trim().toLowerCase().includes("t.i") || 
      this.funcionario?.cargo.trim().toLowerCase().includes("faxineira") || 
      this.funcionario?.cargo.trim().toLowerCase().includes("assistente administrativa rh")
    ) {
      if (!this.linhas || this.linhas.length === 0) {
        alert("Nenhum dado para gerar o relatório PDF!");
        return;
      }

      const funcionario = this.funcionario?.nome || "Funcionário";
      const cargo = this.funcionario?.cargo || "Cargo";
      const mesAno = `${String(this.mesSelecionado).padStart(2, "0")}/${
        this.anoSelecionado
      }`;

      // === Cabeçalho da tabela ===
      const tabelaBody: any[] = [
        [
          { text: "Dia", bold: true, fontSize: 10 },
          { text: "Entrada", bold: true, fontSize: 10 },
          { text: "Almoço", bold: true, fontSize: 10 },
          { text: "Retorno", bold: true, fontSize: 10 },
          { text: "Saída", bold: true, fontSize: 10 },
          { text: "Total", bold: true, fontSize: 10 },
          { text: "Banco", bold: true, fontSize: 10 },
          { text: "Tipo", bold: true, fontSize: 10 },
          { text: "Obs.", bold: true, fontSize: 10 },
        ],
      ];

      // === Linhas ===
      this.linhas.forEach((linha) => {
        tabelaBody.push([
          {
            text: this.formatarData(linha.data),
            alignment: "center",
            fontSize: 8,
          },
          {
            text: linha.entrada?.hora || "-",
            alignment: "center",
            fontSize: 8,
          },
          { text: linha.almoco?.hora || "-", alignment: "center", fontSize: 8 },
          {
            text: linha.retorno?.hora || "-",
            alignment: "center",
            fontSize: 8,
          },
          { text: linha.saida?.hora || "-", alignment: "center", fontSize: 8 },
          { text: linha.totalHoras || "-", alignment: "center", fontSize: 8 },
          { text: linha.bancoHoras || "-", alignment: "center", fontSize: 8 },
          {
            text: linha.tipo || "-",
            alignment: "center",
            fontSize: 8,
            color:
              linha.tipo === "Haver"
                ? "green"
                : linha.tipo === "Compensada"
                ? "red"
                : "black",
          },

          { text: linha.observacao || "-", alignment: "center", fontSize: 8 },
        ]);
      });
      let horaEntrada: any;
      let horaSaida: any;
      if(this.funcionario?.cargo.trim().toLowerCase().includes("faxineira")){
        horaEntrada = '07:00'
        horaSaida = '17:00'
      }else {
        horaEntrada = '08:00'
        horaSaida = '18:00'
      }
      // === Monta o documento PDF ===
      const docDefinition: any = {
        content: [
          {
            text: "Espelho do Cartão Ponto",
            style: "titulo",
          },
          {
            text: `Funcionário: ${funcionario}\nCargo: ${cargo}\nMês/Ano: ${mesAno}\nHorário de Trabalho: Segunda à Sexta\nEntrada: ${horaEntrada} HRS\nIntervalo do Almoço: 01:12 HRS\nSaída: ${horaSaida}\nHoras Trabalhadas Por Dia: 08:48:00 HRS\n44 HRS Semanais`,
            style: "subtitulo",
          },
          {
            table: {
              headerRows: 1,
              widths: [30, 50, 50, 50, 50, 50, 60, 80, 50], // 👈 todas as colunas com largura igual
              body: tabelaBody,
            },
            layout: {
              fillColor: (rowIndex: number) =>
                rowIndex === 0 ? "#e0e0e0" : null,
            },
            margin: [0, 10, 0, 10],
          },

          // === Bloco de totais fora da tabela ===
          {
            alignment: "right", // alinha o bloco no canto direito da folha
            margin: [0, 10, 0, 0],
            stack: [
              {
                text: [
                  { text: "Horas Mês Passado: ", bold: true },
                  { text: `${this.horasHaverMesPassado}\n` },
                  { text: "Haver: ", bold: true },
                  { text: `${this.totalHaver}\n` },
                  { text: "Horas Pagas no Holerite: ", bold: true },
                  { text: `${this.totalHolerite}\n` },
                  { text: "Compensada: ", bold: true },
                  { text: `${this.totalCompensada}\n` },
                  { text: "Banco Final: ", bold: true },
                  { text: `${this.totalBancoFinal}` },
                ],
                alignment: "left", // textos alinhados à esquerda dentro do bloco
              },
            ],
          },

          // === Assinatura ===
          {
            text: "_________________________________________\nAssinatura do Funcionário",
            alignment: "center",
            margin: [0, 30, 0, 0],
          },
        ],
        styles: {
          titulo: {
            fontSize: 14,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 10],
          },
          subtitulo: {
            fontSize: 10,
            margin: [0, 0, 0, 10],
          },
        },
        pageSize: "A4",
        pageMargins: [30, 40, 30, 40],
      };

      pdfMake.createPdf(docDefinition).open();
    } else {
      if (!this.linhas || this.linhas.length === 0) {
        alert("Nenhum dado para gerar o relatório PDF!");
        return;
      }

      const funcionario = this.funcionario?.nome || "Funcionário";
      const cargo = this.funcionario?.cargo || "Cargo";
      const mesAno = `${String(this.mesSelecionado).padStart(2, "0")}/${
        this.anoSelecionado
      }`;

      // === Cabeçalho da tabela (sem Total e Banco) ===
      const tabelaBody: any[] = [
        [
          { text: "Dia", bold: true },
          { text: "Entrada", bold: true },
          { text: "Almoço", bold: true },
          { text: "Retorno", bold: true },
          { text: "Saída", bold: true },
          { text: "Tipo", bold: true },
          { text: "Obs.", bold: true },
        ],
      ];

      // === Linhas ===
      this.linhas.forEach((linha) => {
        tabelaBody.push([
          { text: this.formatarData(linha.data), alignment: "center" },
          { text: linha.entrada?.hora || "-", alignment: "center" },
          { text: linha.almoco?.hora || "-", alignment: "center" },
          { text: linha.retorno?.hora || "-", alignment: "center" },
          { text: linha.saida?.hora || "-", alignment: "center" },
          {
            text: linha.tipo || "-",
            alignment: "center",
            color:
              linha.tipo === "Haver"
                ? "green"
                : linha.tipo === "Compensada"
                ? "red"
                : "black",
          },
          { text: linha.observacao || "-", alignment: "center" },
        ]);
      });
      let horaEntrada: any;
      let horaSaida: any;
      if(this.funcionario?.cargo.trim().toLowerCase().includes("faxineira")){
        horaEntrada = '07:00'
        horaSaida = '17:00'
      }else {
        horaEntrada = '08:00'
        horaSaida = '18:00'
      }
      // === Documento PDF ===
      const docDefinition: any = {
        content: [
          {
            text: "Espelho do Cartão Ponto",
            style: "titulo",
          },
          {
            
            text: `Funcionário: ${funcionario}\nCargo: ${cargo}\nMês/Ano: ${mesAno}\nHorário de Trabalho: Segunda à Sexta\nEntrada: ${horaEntrada} HRS\nIntervalo do Almoço: 01:12 HRS\nSaída: ${horaSaida}\nHoras Trabalhadas Por Dia: 08:48:00 HRS\n44 HRS Semanais`,
            style: "subtitulo",
          },
          {
            table: {
              headerRows: 1,
              widths: [50, 60, 60, 60, 60, 80, 80],
              body: tabelaBody,
            },
            layout: {
              fillColor: (rowIndex: number) =>
                rowIndex === 0 ? "#e0e0e0" : null,
            },
            margin: [0, 10, 0, 10],
          },

          // === Bloco de totais simplificado ===
          {
            alignment: "right",
            margin: [0, 10, 0, 0],
            stack: [
              {
                text: [
                  { text: "Horas Mês Passado: ", bold: true },
                  { text: `${this.horasHaverMesPassado}\n` },
                  { text: "Horas Pagas no Holerite: ", bold: true },
                  { text: `${this.totalHolerite}\n` },
                  { text: "Banco Final: ", bold: true },
                  { text: `${this.totalBancoFinal}` },
                ],
                alignment: "left",
              },
            ],
          },

          // === Assinatura ===
          {
            text: "_________________________________________\nAssinatura do Funcionário",
            alignment: "center",
            margin: [0, 10, 0, 0],
          },
        ],
        styles: {
          titulo: {
            fontSize: 15,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 10],
          },
          subtitulo: {
            fontSize: 10,
            margin: [0, 0, 0, 10],
          },
        },
        pageSize: "A4",
        pageMargins: [30, 40, 40, 20],
      };

      pdfMake.createPdf(docDefinition).open();
    }
  }

  formatarData(dataStr: string): string {
    const [ano, mes, dia] = dataStr.split("-");
    return `${dia}/${mes}`;
  }
=======
  enviarPeriodo() {}
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
=======
      const totalDur = DateTime.fromSeconds(total).toUTC();
      const totalStr = total > 0 ? totalDur.toFormat("HH:mm:ss") : "";
=======
      // formata um "duracionômetro" HH:mm:ss a partir de segundos
      const fmtDur = (seg: number) =>
        DateTime.fromSeconds(Math.max(seg, 0)).toUTC().toFormat("HH:mm:ss");
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)

      const totalStr = total > 0 ? fmtDur(total) : "";

      const bancoSeg = total - JORNADA_PADRAO_SEG;
      const bancoStrAbs = fmtDur(Math.abs(bancoSeg));

      if (total === 0) {
        linha.tipo = "Falta";
        linha.totalHoras = "";
        linha.bancoHoras = "-" + fmtDur(JORNADA_PADRAO_SEG);
      } else if (ehSabado) {
        linha.tipo = "Holerite";
        linha.totalHoras = totalStr;
        linha.bancoHoras = "+" + totalStr;
      } else {
        linha.totalHoras = totalStr;
        linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStrAbs;
        linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";
      }

      linha.diaSemana = dtDia.setLocale("pt-BR").toFormat("ccc");
      return linha;
    });

    return linhas.sort((a, b) => (a.data > b.data ? 1 : -1));
  }

  async recalcularLinha(linha: LinhaTabela) {
    // Normaliza "H:mm" / "HH:mm" -> "HH:mm:00" e "H:mm:ss" -> "HH:mm:ss"
=======
>>>>>>> 922f7d47 (correção no input para aceitar segundos e alteração na forma  de como enviar alteração no horario ao backend)
    const toHHMMSS = (h?: string) => {
      if (!h) return "";
      if (/^\d{1,2}:\d{2}$/.test(h)) return h.padStart(5, "0") + ":00";
      if (/^\d{1,2}:\d{2}:\d{2}$/.test(h)) return h.padStart(8, "0");
      return h;
    };

    // 🧩 Parser flexível
    const parseFlexible = (h?: string) => {
      const s = toHHMMSS(h);
      if (!s) return null;
      const dt = DateTime.fromFormat(s, "HH:mm:ss", { zone: "utc" });
      return dt.isValid ? dt : null;
    };

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
  salvarAlteracoes(dados: any) {}
>>>>>>> 59278cee (add tela e calculo relatorio do sistema relatorio-banco)
=======
    const entrada = parse(linha.entrada?.hora);
    const almoco = parse(linha.almoco?.hora);
    const retorno = parse(linha.retorno?.hora);
    const saida = parse(linha.saida?.hora);
=======
=======
    // ⏱️ Obtém as horas
>>>>>>> 922f7d47 (correção no input para aceitar segundos e alteração na forma  de como enviar alteração no horario ao backend)
    const entrada = parseFlexible(linha.entrada?.hora);
    const almoco = parseFlexible(linha.almoco?.hora);
    const retorno = parseFlexible(linha.retorno?.hora);
    const saida = parseFlexible(linha.saida?.hora);
>>>>>>> 86ed824d (correção formula e calculos do sistema gerar relatorio)

    // 🕒 Cálculo total
    let total = 0;
    if (entrada && almoco) total += almoco.diff(entrada, "seconds").seconds;
    if (retorno && saida) total += saida.diff(retorno, "seconds").seconds;

    const fmtDur = (seg: number) =>
      DateTime.fromSeconds(Math.max(seg, 0)).toUTC().toFormat("HH:mm:ss");

    const totalStr = total > 0 ? fmtDur(total) : "";

    const JORNADA_PADRAO_SEG = 8 * 3600 + 48 * 60; // 08:48:00
    const bancoSeg = total - JORNADA_PADRAO_SEG;
    const bancoStr = fmtDur(Math.abs(bancoSeg));

    linha.totalHoras = totalStr;
    linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStr;
    linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";

    // 🔠 Mapeamento de campos
    const tipos = ["Entrada", "Saída Almoço", "Retorno Almoço", "Saída Final"];
    const campos = [linha.entrada, linha.almoco, linha.retorno, linha.saida];

    try {
      for (let i = 0; i < campos.length; i++) {
        const campo = campos[i];
        const tipo = tipos[i];
        if (!campo) continue;

        const horaNormalizada = toHHMMSS(campo.hora);

        // 🕵️ Só envia se o valor realmente mudou
        if (campo.horaAnterior === horaNormalizada) continue;

        // 🗑️ Caso tenha sido apagado e tinha ID → excluir
        if (!campo.hora && campo.id) {
          try {
            await firstValueFrom(this.service.excluirHorario(campo.id));
            campo.id = undefined;
          } catch (err) {
            console.error("Erro ao excluir horário:", err);
            alert("Erro ao excluir horário no servidor!");
          }
          continue;
        }

        if (!campo.hora) continue;

        const payload = {
          idfunc: this.funcionario.id,
          nome: this.funcionario.nome,
          data: linha.data,
          hora: horaNormalizada,
          tipo_ponto: tipo,
        };

        try {
          if (campo.id) {
            await firstValueFrom(
              this.service.atualizarHorario({
                id: campo.id,
                hora: horaNormalizada,
              })
            );
          } else {
            const res: any = await firstValueFrom(
              this.service.inserirHorario(payload)
            );
            campo.id = res.id;
          }

          // Atualiza valores locais
          campo.hora = horaNormalizada;
          campo.horaAnterior = horaNormalizada;
        } catch (err) {
          console.error("Erro ao salvar horário:", err);
          alert("Erro ao salvar horário no servidor!");
        }
      }

      // 🔄 Atualiza totais gerais no final
      this.calcularTotaisGerais();
    } catch (err) {
      console.error("Erro geral no recalcularLinha:", err);
      alert("Erro ao atualizar horários!");
    } finally {
      this.recalculando = false; // ✅ Libera para próxima execução
    }
  }

  private parseDuracaoSeg(valor: string): number {
    if (!valor) return 0;

    const s = valor.trim();

    // Detecta sinal
    const negativo = s.startsWith("-");

    // Remove sinal para parse puro
    const limpo = negativo ? s.substring(1) : s;

    const partes = limpo.split(":");

    if (partes.length < 2 || partes.length > 3) return 0;

    const h = Number(partes[0]);
    const m = Number(partes[1]);
    const sec = partes.length === 3 ? Number(partes[2]) : 0;

    if ([h, m, sec].some((x) => isNaN(x))) return 0;

    const total = h * 3600 + m * 60 + sec;

    return negativo ? -total : total;
  }

  calcularTotaisGerais() {
    if (
      this.funcionario?.cargo.trim().toLowerCase().includes("motorista") ||
      this.funcionario?.cargo.trim().toLowerCase().includes("t.i") || this.funcionario?.cargo.trim().toLowerCase().includes("faxineira") 
      || this.funcionario?.cargo.trim().toLowerCase().includes("assistente administrativa rh")
    ) {
      this.loading.hide();
      const LIMITE_HOLERITE_SEG = 1 * 3600 + 12 * 60; // 01:12:00

      let totalHaverSeg = 0; // positivos
      let totalCompSeg = 0; // manter NEGATIVO
      let totalHoleriteSeg = 0; // excedente dos positivos

      // 1) Soma das linhas do mês atual
      for (const linha of this.linhas) {
        const bancoStr = (linha.bancoHoras || "").trim();
        if (!bancoStr) continue;

        const seg = this.parseDuracaoSeg(bancoStr); // seu parser robusto
        if (seg < 0) {
          totalCompSeg += seg; // mantém negativo
        } else if (seg > 0) {
          totalHaverSeg += seg;
          const excedente = Math.max(0, seg - LIMITE_HOLERITE_SEG);
          totalHoleriteSeg += excedente;
        }
      }

      // 2) Saldo do mês passado (usar parser de DURAÇÃO, não DateTime)
      const baseSeg = this.parseDuracaoSeg(
        this.horasHaverMesPassado || "00:00:00"
      );

      // 3) Regras que você pediu
      debugger;
      const totalHaverInclBaseSeg =
        baseSeg > 0 ? totalHaverSeg + baseSeg : totalHaverSeg;
      debugger;
      const totalCompInclBaseSeg =
        baseSeg < 0 ? totalCompSeg + baseSeg : totalCompSeg;
      debugger;
      // 4) Formatações (Duration para não “virar” em 24h)
      this.totalHaver = this.formatDuracaoHHMMSS(totalHaverInclBaseSeg);
      this.totalCompensada =
        totalCompInclBaseSeg < 0
          ? "-" + this.formatDuracaoHHMMSS(Math.abs(totalCompInclBaseSeg))
          : this.formatDuracaoHHMMSS(0);
      this.totalHolerite = this.formatDuracaoHHMMSS(totalHoleriteSeg);

      // 5) Banco parcial e final
      var bancoSeg = null;
      debugger;
      if (baseSeg > 0) {
        bancoSeg = totalHaverInclBaseSeg - totalHoleriteSeg;
      } else {
        bancoSeg = totalHaverInclBaseSeg - totalHoleriteSeg;
      }
      const bancoFinalSeg = bancoSeg + totalCompInclBaseSeg; // comp é negativo → reduz

      this.totalBancoHoras =
        (bancoSeg >= 0 ? "+" : "-") +
        this.formatDuracaoHHMMSS(Math.abs(bancoSeg));
      this.totalBancoFinal =
        (bancoFinalSeg >= 0 ? "+" : "-") +
        this.formatDuracaoHHMMSS(Math.abs(bancoFinalSeg));
    } else {
      this.loading.hide();

      // 1) Total de horas no holerite = todas as horas trabalhadas no sábado
      let totalHoleriteSeg = 0;

      for (const linha of this.linhas) {
        const bancoStr = (linha.bancoHoras || "").trim();
        if (!bancoStr) continue;

        const seg = this.parseDuracaoSeg(bancoStr); // já existe no seu código
        if (!seg || seg <= 0) continue; // ignora negativas e zero

        // 👉 aqui usamos diretamente Luxon para a data
        // se a data vem como "2025-10-18"
        const data = DateTime.fromISO(linha.data);

        // Luxon: 1 = segunda, ..., 6 = sábado, 7 = domingo
        if (data.isValid && data.weekday === 6) {
          totalHoleriteSeg += seg;
        }
      }

      // 2) Saldo do mês anterior (mantém regra antiga)
      const baseSeg = this.parseDuracaoSeg(
        this.horasHaverMesPassado || "00:00:00"
      );

      // 3) Totais antigos que não são mais usados
      this.totalHaver = this.formatDuracaoHHMMSS(0);
      this.totalCompensada = this.formatDuracaoHHMMSS(0);

      // 4) Horas no holerite = só o que veio de sábado
      this.totalHolerite = this.formatDuracaoHHMMSS(totalHoleriteSeg);

      // 5) Banco final = simplesmente o saldo do mês anterior
      const sinal = baseSeg >= 0 ? "+" : "-";
      const saldoFormatado = this.formatDuracaoHHMMSS(Math.abs(baseSeg));

      // Se você ainda exibe os dois campos, pode manter assim:
      this.totalBancoHoras = `${sinal}${saldoFormatado}`;
      this.totalBancoFinal = `${sinal}${saldoFormatado}`;
    }
  }

  // helper de formatação (coloque fora da função)
  formatDuracaoHHMMSS(totalSeg: number): string {
    return Duration.fromObject({ seconds: totalSeg })
      .shiftTo("hours", "minutes", "seconds")
      .toFormat("hh:mm:ss", { floor: true });
  }

  atualizarTipo(linha: LinhaTabela) {
    if (!linha.bancoHoras) return;

    let valor = linha.bancoHoras.trim();
    if (!valor.startsWith("+") && !valor.startsWith("-")) {
      const dt = DateTime.fromFormat(valor, "HH:mm:ss");
      if (!dt.isValid) return;
      linha.tipo = "Haver";
      valor = "+" + valor;
    } else {
      linha.tipo = valor.startsWith("+") ? "Haver" : "Compensada";
    }

    linha.bancoHoras = valor;
    this.calcularTotaisGerais();
  }
<<<<<<< HEAD
>>>>>>> 77c15d2b (relatorio de banco ajustado layout e altera horario no registro de ponto e adiciona horario no registro de ponto)
=======

  atualizarTipoManual(linha: LinhaTabela) {}

  salvarRelatorio() {
    this.loading.show("Salvando, Aguarde...");
    const payload = {
      id: this.idRelatorioAtual, // pode ser undefined
      idfunc: this.funcionario.id,
      nomeFuncionario: this.funcionario.nome,
      jsonRelatorio: {
        funcionario: this.funcionario.nome,
        mes: `${this.anoSelecionado}-${String(this.mesSelecionado).padStart(
          2,
          "0"
        )}`,
        linhas: this.linhas,
        totais: {
          totalHaver: this.totalHaver,
          totalCompensada: this.totalCompensada,
          totalBancoFinal: this.totalBancoFinal,
        },
      },
      saldoBancoFinal: this.totalBancoFinal,
      horasPagasHolerite: this.totalHolerite,
      mesReferencia: `${this.anoSelecionado}-${String(
        this.mesSelecionado
      ).padStart(2, "0")}`,
    };

    if (this.idRelatorioAtual) {
      // atualizar
      this.service.atualizarRelatorio(payload).subscribe({
        next: () => {
          this.loading.hide();
          alert("✅ Relatório atualizado com sucesso!");
          this.fecharRelatorio.emit(true);
          return;
        },
        error: (err) => {
          this.loading.hide();
          alert("Erro ao atualizar relatório: " + err.message);
        },
      });
    } else {
      // salvar novo
      this.service.salvarRelatorio(payload).subscribe({
        next: (res: any) => {
          this.loading.hide();
          alert("Relatório salvo com sucesso!");
          this.idRelatorioAtual = res.id;
          this.fecharRelatorio.emit(true);
          return;
        },
        error: (err) => {
          this.loading.hide();
          alert("Erro ao salvar relatório: " + err.message);
        },
      });
    }
  }

  gerarPdfRelatorio() {
    if (
      this.funcionario?.cargo.trim().toLowerCase().includes("motorista") ||
      this.funcionario?.cargo.trim().toLowerCase().includes("t.i") || 
      this.funcionario?.cargo.trim().toLowerCase().includes("faxineira") || 
      this.funcionario?.cargo.trim().toLowerCase().includes("assistente administrativa rh")
    ) {
      if (!this.linhas || this.linhas.length === 0) {
        alert("Nenhum dado para gerar o relatório PDF!");
        return;
      }

      const funcionario = this.funcionario?.nome || "Funcionário";
      const cargo = this.funcionario?.cargo || "Cargo";
      const mesAno = `${String(this.mesSelecionado).padStart(2, "0")}/${
        this.anoSelecionado
      }`;

      // === Cabeçalho da tabela ===
      const tabelaBody: any[] = [
        [
          { text: "Dia", bold: true, fontSize: 10 },
          { text: "Entrada", bold: true, fontSize: 10 },
          { text: "Almoço", bold: true, fontSize: 10 },
          { text: "Retorno", bold: true, fontSize: 10 },
          { text: "Saída", bold: true, fontSize: 10 },
          { text: "Total", bold: true, fontSize: 10 },
          { text: "Banco", bold: true, fontSize: 10 },
          { text: "Tipo", bold: true, fontSize: 10 },
          { text: "Obs.", bold: true, fontSize: 10 },
        ],
      ];

      // === Linhas ===
      this.linhas.forEach((linha) => {
        tabelaBody.push([
          {
            text: this.formatarData(linha.data),
            alignment: "center",
            fontSize: 8,
          },
          {
            text: linha.entrada?.hora || "-",
            alignment: "center",
            fontSize: 8,
          },
          { text: linha.almoco?.hora || "-", alignment: "center", fontSize: 8 },
          {
            text: linha.retorno?.hora || "-",
            alignment: "center",
            fontSize: 8,
          },
          { text: linha.saida?.hora || "-", alignment: "center", fontSize: 8 },
          { text: linha.totalHoras || "-", alignment: "center", fontSize: 8 },
          { text: linha.bancoHoras || "-", alignment: "center", fontSize: 8 },
          {
            text: linha.tipo || "-",
            alignment: "center",
            fontSize: 8,
            color:
              linha.tipo === "Haver"
                ? "green"
                : linha.tipo === "Compensada"
                ? "red"
                : "black",
          },

          { text: linha.observacao || "-", alignment: "center", fontSize: 8 },
        ]);
      });
      let horaEntrada: any;
      let horaSaida: any;
      if(this.funcionario?.cargo.trim().toLowerCase().includes("faxineira")){
        horaEntrada = '07:00'
        horaSaida = '17:00'
      }else {
        horaEntrada = '08:00'
        horaSaida = '18:00'
      }
      // === Monta o documento PDF ===
      const docDefinition: any = {
        content: [
          {
            text: "Espelho do Cartão Ponto",
            style: "titulo",
          },
          {
            text: `Funcionário: ${funcionario}\nCargo: ${cargo}\nMês/Ano: ${mesAno}\nHorário de Trabalho: Segunda à Sexta\nEntrada: ${horaEntrada} HRS\nIntervalo do Almoço: 01:12 HRS\nSaída: ${horaSaida}\nHoras Trabalhadas Por Dia: 08:48:00 HRS\n44 HRS Semanais`,
            style: "subtitulo",
          },
          {
            table: {
              headerRows: 1,
              widths: [30, 50, 50, 50, 50, 50, 60, 80, 50], // 👈 todas as colunas com largura igual
              body: tabelaBody,
            },
            layout: {
              fillColor: (rowIndex: number) =>
                rowIndex === 0 ? "#e0e0e0" : null,
            },
            margin: [0, 10, 0, 10],
          },

          // === Bloco de totais fora da tabela ===
          {
            alignment: "right", // alinha o bloco no canto direito da folha
            margin: [0, 10, 0, 0],
            stack: [
              {
                text: [
                  { text: "Horas Mês Passado: ", bold: true },
                  { text: `${this.horasHaverMesPassado}\n` },
                  { text: "Haver: ", bold: true },
                  { text: `${this.totalHaver}\n` },
                  { text: "Horas Pagas no Holerite: ", bold: true },
                  { text: `${this.totalHolerite}\n` },
                  { text: "Compensada: ", bold: true },
                  { text: `${this.totalCompensada}\n` },
                  { text: "Banco Final: ", bold: true },
                  { text: `${this.totalBancoFinal}` },
                ],
                alignment: "left", // textos alinhados à esquerda dentro do bloco
              },
            ],
          },

          // === Assinatura ===
          {
            text: "_________________________________________\nAssinatura do Funcionário",
            alignment: "center",
            margin: [0, 30, 0, 0],
          },
        ],
        styles: {
          titulo: {
            fontSize: 14,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 10],
          },
          subtitulo: {
            fontSize: 10,
            margin: [0, 0, 0, 10],
          },
        },
        pageSize: "A4",
        pageMargins: [30, 40, 30, 40],
      };

      pdfMake.createPdf(docDefinition).open();
    } else {
      if (!this.linhas || this.linhas.length === 0) {
        alert("Nenhum dado para gerar o relatório PDF!");
        return;
      }

      const funcionario = this.funcionario?.nome || "Funcionário";
      const cargo = this.funcionario?.cargo || "Cargo";
      const mesAno = `${String(this.mesSelecionado).padStart(2, "0")}/${
        this.anoSelecionado
      }`;

      // === Cabeçalho da tabela (sem Total e Banco) ===
      const tabelaBody: any[] = [
        [
          { text: "Dia", bold: true },
          { text: "Entrada", bold: true },
          { text: "Almoço", bold: true },
          { text: "Retorno", bold: true },
          { text: "Saída", bold: true },
          { text: "Tipo", bold: true },
          { text: "Obs.", bold: true },
        ],
      ];

      // === Linhas ===
      this.linhas.forEach((linha) => {
        tabelaBody.push([
          { text: this.formatarData(linha.data), alignment: "center" },
          { text: linha.entrada?.hora || "-", alignment: "center" },
          { text: linha.almoco?.hora || "-", alignment: "center" },
          { text: linha.retorno?.hora || "-", alignment: "center" },
          { text: linha.saida?.hora || "-", alignment: "center" },
          {
            text: linha.tipo || "-",
            alignment: "center",
            color:
              linha.tipo === "Haver"
                ? "green"
                : linha.tipo === "Compensada"
                ? "red"
                : "black",
          },
          { text: linha.observacao || "-", alignment: "center" },
        ]);
      });
      let horaEntrada: any;
      let horaSaida: any;
      if(this.funcionario?.cargo.trim().toLowerCase().includes("faxineira")){
        horaEntrada = '07:00'
        horaSaida = '17:00'
      }else {
        horaEntrada = '08:00'
        horaSaida = '18:00'
      }
      // === Documento PDF ===
      const docDefinition: any = {
        content: [
          {
            text: "Espelho do Cartão Ponto",
            style: "titulo",
          },
          {
            
            text: `Funcionário: ${funcionario}\nCargo: ${cargo}\nMês/Ano: ${mesAno}\nHorário de Trabalho: Segunda à Sexta\nEntrada: ${horaEntrada} HRS\nIntervalo do Almoço: 01:12 HRS\nSaída: ${horaSaida}\nHoras Trabalhadas Por Dia: 08:48:00 HRS\n44 HRS Semanais`,
            style: "subtitulo",
          },
          {
            table: {
              headerRows: 1,
              widths: [50, 60, 60, 60, 60, 80, 80],
              body: tabelaBody,
            },
            layout: {
              fillColor: (rowIndex: number) =>
                rowIndex === 0 ? "#e0e0e0" : null,
            },
            margin: [0, 10, 0, 10],
          },

          // === Bloco de totais simplificado ===
          {
            alignment: "right",
            margin: [0, 10, 0, 0],
            stack: [
              {
                text: [
                  { text: "Horas Mês Passado: ", bold: true },
                  { text: `${this.horasHaverMesPassado}\n` },
                  { text: "Horas Pagas no Holerite: ", bold: true },
                  { text: `${this.totalHolerite}\n` },
                  { text: "Banco Final: ", bold: true },
                  { text: `${this.totalBancoFinal}` },
                ],
                alignment: "left",
              },
            ],
          },

          // === Assinatura ===
          {
            text: "_________________________________________\nAssinatura do Funcionário",
            alignment: "center",
            margin: [0, 10, 0, 0],
          },
        ],
        styles: {
          titulo: {
            fontSize: 15,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 10],
          },
          subtitulo: {
            fontSize: 10,
            margin: [0, 0, 0, 10],
          },
        },
        pageSize: "A4",
        pageMargins: [30, 40, 40, 20],
      };

      pdfMake.createPdf(docDefinition).open();
    }
  }

  formatarData(dataStr: string): string {
    const [ano, mes, dia] = dataStr.split("-");
    return `${dia}/${mes}`;
  }
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
}
