import { HttpClient } from "@angular/common/http";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../../services/banco-de-horas-api.service";
import { DateTime } from "luxon";
import { LinhaTabela } from "../../../models/linha-tabela.model";
import { RegistroPonto } from "../../../models/registro-ponto.model";
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
import { LoadingService } from "src/app/services/loading.service";
import { PageStateResetService } from "src/app/services/page-state-reset.service";
(pdfMake as any).vfs = pdfFonts;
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
  @Output() fecharRelatorio = new EventEmitter<any>();
  linhasMeses: any[] = [];
  linhas: any[] = [];
  mesSelecionado!: number;
  anoSelecionado = new Date().getFullYear();
  dataInicio!: string;
  dataFim!: string;
  mesAnoSelecionado: boolean = false;
  registros: any;
  idRelatorioAtual: any;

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
    this.resetService.clear(this);
  }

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
          console.log(res);
          if (res.encontrado && res.relatorio) {
            const json = res.relatorio.json_relatorio;

            this.linhas = json.linhas;
            this.idRelatorioAtual = res.relatorio.id;
            this.horasHaverMesPassado =
              res.relatorio.horaHMesPassado == 0
                ? this.horasHaverMesPassado
                : res.relatorio.horaHMesPassado;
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
    this.service
      .buscarRegistroDePontoMes(
        idfunc,
        this.mesSelecionado,
        this.anoSelecionado
      )
      .subscribe({
        next: (res: any) => {
          this.registros = res.registros;

          if (res.horaHMesPassado == 0) {
            // mantém o valor anterior
            this.horasHaverMesPassado = this.horasHaverMesPassado;
          } else {
            this.horasHaverMesPassado = this.toHHMMSS(res.horaHMesPassado);
          }
          this.linhas = this.processarRegistros(this.registros);
          this.calcularTotaisGerais();
        },
        error: (err) => {
          alert(err.error?.erro || "Erro ao buscar informações no servidor!");
        },
      });
  }

  processarRegistros(registros: RegistroPonto[]): LinhaTabela[] {
    const dias: { [data: string]: LinhaTabela } = {};

    for (const reg of registros) {
      const dt = DateTime.fromISO(reg.data, { zone: "utc" });
      const dia = dt.toFormat("yyyy-LL-dd");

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

      if (reg.tipo_ponto === "Entrada")
        dias[dia].entrada = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Saída Almoço")
        dias[dia].almoco = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Retorno Almoço")
        dias[dia].retorno = { hora: reg.hora, id: reg.id };
      if (reg.tipo_ponto === "Saída Final")
        dias[dia].saida = { hora: reg.hora, id: reg.id };
    }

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

    const linhas: LinhaTabela[] = Object.values(dias).map((linha) => {
      const parse = (h?: string) =>
        h ? DateTime.fromFormat(h, "HH:mm:ss") : null;

      const dtDia = DateTime.fromISO(linha.data);
      const ehSabado = dtDia.weekday === 6;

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
      const bancoStr = total > 0 ? bancoDur.toFormat("HH:mm:ss") : "";

      if (total === 0) {
        linha.tipo = "Falta";
        linha.totalHoras = "";
        const jornadaPadraoSeg = 8 * 3600 + 48 * 60;
        const jornadaDur = DateTime.fromSeconds(jornadaPadraoSeg).toUTC();
        linha.bancoHoras = "-" + jornadaDur.toFormat("HH:mm:ss");
      } else if (ehSabado) {
        linha.tipo = "Holerite";
        linha.totalHoras = totalStr;
        linha.bancoHoras = "+" + totalStr;
      } else {
        linha.totalHoras = totalStr;
        linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStr;
        linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";
      }

      linha.diaSemana = dtDia.setLocale("pt-BR").toFormat("ccc");
      return linha;
    });

    return linhas.sort((a, b) => (a.data > b.data ? 1 : -1));
  }

  async recalcularLinha(linha: LinhaTabela) {
    const parse = (h?: string) => {
      if (!h) return null;
      const time = h.length === 5 ? h + ":00" : h;
      const dt = DateTime.fromFormat(time, "HH:mm:ss");
      return dt.isValid ? dt : null;
    };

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

    const tipos = ["Entrada", "Saída Almoço", "Retorno Almoço", "Saída Final"];
    const campos = [linha.entrada, linha.almoco, linha.retorno, linha.saida];

    this.loading.show("Aguarde...");

    try {
      for (let i = 0; i < campos.length; i++) {
        const campo = campos[i];
        const tipo = tipos[i];

        // 🧩 Caso o campo esteja vazio e tenha ID → excluir horário
        if (!campo?.hora && campo?.id) {
          try {
            await this.service.excluirHorario(campo.id).toPromise();
            campo.id = undefined; // limpa o ID localmente
          } catch (err) {
            console.error("Erro ao excluir horário:", err);
            alert("Erro ao excluir horário no servidor!");
          }
          continue;
        }

        // 🧩 Caso o campo esteja vazio e não tenha ID → não faz nada
        if (!campo?.hora) continue;

        const payload = {
          idfunc: this.funcionario.id,
          nome: this.funcionario.nome,
          data: linha.data,
          hora: campo.hora,
          tipo_ponto: tipo,
        };

        // Atualiza ou insere conforme o caso
        if (campo.id) {
          await this.service
            .atualizarHorario({ id: campo.id, hora: campo.hora })
            .toPromise();
        } else {
          const res: any = await this.service
            .inserirHorario(payload)
            .toPromise();
          campo.id = res.id;
        }
      }

      this.calcularTotaisGerais();
    } catch (err) {
      console.error("Erro ao atualizar/inserir horários:", err);
      alert("Erro ao atualizar ou inserir horários!");
    } finally {
      this.loading.hide();
    }
  }

  private parseDuracaoSeg(valor: string): number {
    if (!valor) return 0;
    const s = valor.trim();

    // Sinal
    const sinal = s.startsWith("-") ? -1 : 1;

    // Limpa +/-
    const limpo = s.replace(/[+-]/g, "").trim();

    // Aceita HH:mm:ss ou HH:mm
    let dt = DateTime.fromFormat(limpo, "HH:mm:ss");
    if (!dt.isValid) dt = DateTime.fromFormat(limpo, "HH:mm");

    if (!dt.isValid) return 0;

    const seg = dt.hour * 3600 + dt.minute * 60 + dt.second;
    return seg * sinal;
  }

  calcularTotaisGerais() {
    this.loading.hide();
    const LIMITE_HOLERITE_SEG = 1 * 3600 + 16 * 60; // 01:16:00 = 4560s

    let totalHaverSeg = 0; // soma de TODOS os positivos
    let totalCompSeg = 0; // soma do módulo dos negativos
    let totalHoleriteSeg = 0; // excedente (> 01:16:00) dos positivos

    for (const linha of this.linhas) {
      const bancoStr = (linha.bancoHoras || "").trim();
      if (!bancoStr) continue;

      const seg = this.parseDuracaoSeg(bancoStr);
      if (seg < 0) {
        totalCompSeg += Math.abs(seg);
      } else if (seg > 0) {
        totalHaverSeg += seg;
        const excedente = Math.max(0, seg - LIMITE_HOLERITE_SEG);
        totalHoleriteSeg += excedente;
      }
    }

    this.totalHaver = DateTime.fromSeconds(totalHaverSeg)
      .toUTC()
      .toFormat("HH:mm:ss");
    this.totalCompensada = DateTime.fromSeconds(totalCompSeg)
      .toUTC()
      .toFormat("HH:mm:ss");
    this.totalHolerite = DateTime.fromSeconds(totalHoleriteSeg)
      .toUTC()
      .toFormat("HH:mm:ss");
    debugger;
    const baseDt = DateTime.fromFormat(
      this.horasHaverMesPassado || "00:00:00",
      "HH:mm:ss"
    );
    debugger;
    const baseSeg = baseDt.isValid
      ? baseDt.hour * 3600 + baseDt.minute * 60 + baseDt.second
      : 0;

    const bancoSeg = baseSeg + totalHaverSeg - totalHoleriteSeg;
    const bancoFmt = DateTime.fromSeconds(Math.abs(bancoSeg))
      .toUTC()
      .toFormat("HH:mm:ss");
    this.totalBancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoFmt;

    const bancoFinalSeg = bancoSeg - totalCompSeg;
    const bancoFinalFmt = DateTime.fromSeconds(Math.abs(bancoFinalSeg))
      .toUTC()
      .toFormat("HH:mm:ss");
    this.totalBancoFinal = (bancoFinalSeg >= 0 ? "+" : "-") + bancoFinalFmt;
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
        { text: "Dia", bold: true },
        { text: "Entrada", bold: true },
        { text: "Almoço", bold: true },
        { text: "Retorno", bold: true },
        { text: "Saída", bold: true },
        { text: "Total", bold: true },
        { text: "Banco", bold: true },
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
        { text: linha.totalHoras || "-", alignment: "center" },
        { text: linha.bancoHoras || "-", alignment: "center" },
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

    // === Monta o documento PDF ===
    const docDefinition: any = {
      content: [
        {
          text: "Espelho do Cartão Ponto",
          style: "titulo",
        },
        {
          text: `Funcionário: ${funcionario}\nCargo: ${cargo}\nMês/Ano: ${mesAno}\nHorário de Trabalho: Segunda à Sexta\nEntrada: 08:00 HRS\nIntervalo do Almoço: 01:12 HRS\nSaída: 18HRS\nHoras Trabalhadas Por Dia: 08:48:00 HRS\n44 HRS Semanais`,
          style: "subtitulo",
        },
        {
          table: {
            headerRows: 1,
            widths: [
              "auto",
              "auto",
              "auto",
              "auto",
              "auto",
              "auto",
              "auto",
              "auto",
              "*",
            ],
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
                { text: "Haver Mês Passado: ", bold: true },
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
          margin: [0, 40, 0, 0],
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
      pageMargins: [30, 40, 30, 40],
    };

    pdfMake.createPdf(docDefinition).open();
  }

  formatarData(dataStr: string): string {
    const [ano, mes, dia] = dataStr.split("-");
    return `${dia}/${mes}`;
  }
}
