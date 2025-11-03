import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { BancoDeHorasApiService } from "../../../services/banco-de-horas-api.service";
import { LoadingService } from "src/app/services/loading.service";
import { LinhaTabela } from "../../../models/linha-tabela.model";
import { DateTime } from "luxon";
import { RegistroPonto } from "../../../models/registro-ponto.model";
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
(pdfMake as any).vfs = pdfFonts;

@Component({
  selector: "app-relatorio-banco-vigia",
  templateUrl: "./relatorio-banco-vigia.page.html",
  styleUrls: ["./relatorio-banco-vigia.page.scss"],
  imports: [SHARED_IMPORTS],
})
export class RelatorioBancoVigiaPage implements OnInit {
  @Input() funcionario!: any;
  @Output() fecharRelatorio = new EventEmitter<any>();
  mesAnoSelecionado = false;

  mesSelecionado!: number;
  anoSelecionado = new Date().getFullYear();
  linhas: any[] = [];
  linhasMeses: any[] = [];
  idRelatorioAtual: any;
  registros: any;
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

  constructor(
    private service: BancoDeHorasApiService,
    private loading: LoadingService
  ) {}

  ngOnInit() {
    this.mesAnoSelecionado = false;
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
            debugger;
            debugger;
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
          debugger;
          this.linhas = this.processarRegistros(this.registros);
        },
        error: (err) => {
          alert(err.error?.erro || "Erro ao buscar informações no servidor!");
        },
      });
  }

  processarRegistros(registros: RegistroPonto[]): LinhaTabela[] {
    const dias: { [data: string]: LinhaTabela } = {};
    const cargo = (this.funcionario?.cargo || "").toLowerCase();
    const ehNoturno = cargo.includes("noturno");

    const toHHMMSS = (h?: string) => {
      if (!h) return "";
      if (/^\d{1,2}:\d{2}$/.test(h))
        return (h.length === 4 ? "0" + h : h) + ":00";
      if (/^\d{1,2}:\d{2}:\d{2}$/.test(h)) return h.length === 7 ? "0" + h : h;
      return h;
    };

    const parseFlexible = (h?: string) => {
      const s = toHHMMSS(h);
      if (!s) return null;
      const dt = DateTime.fromFormat(s, "HH:mm:ss", { zone: "utc" });
      return dt.isValid ? dt : null;
    };

    // Agrupa registros existentes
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

      if (ehNoturno) {
        // 👇 Vigia Noturno: só usa Entrada e Saída
        const horaNum = Number(reg.hora.split(":")[0]);
        if (horaNum >= 17) {
          // Noturno → Entrada (à noite)
          dias[dia].entrada = { hora: reg.hora, id: reg.id };
        } else {
          // Matutino → Saída (de manhã seguinte)
          dias[dia].saida = { hora: reg.hora, id: reg.id };
        }
      } else {
        // 👇 Vigia Diurno
        if (reg.tipo_ponto === "Entrada")
          dias[dia].entrada = { hora: reg.hora, id: reg.id };
        if (reg.tipo_ponto === "Saída Almoço")
          dias[dia].almoco = { hora: reg.hora, id: reg.id };
        if (reg.tipo_ponto === "Retorno Almoço")
          dias[dia].retorno = { hora: reg.hora, id: reg.id };
        if (reg.tipo_ponto === "Saída Final")
          dias[dia].saida = { hora: reg.hora, id: reg.id };
      }
    }

    const ano = this.anoSelecionado;
    const mes = this.mesSelecionado;
    const primeiroDia = DateTime.local(ano, mes, 1);
    const ultimoDia = primeiroDia.endOf("month");

    // Cria todos os dias do mês
    for (let d = primeiroDia; d <= ultimoDia; d = d.plus({ days: 1 })) {
      const chave = d.toFormat("yyyy-LL-dd");
      if (!dias[chave]) {
        dias[chave] = {
          data: chave,
          entrada: { hora: "", id: undefined },
          almoco: { hora: "", id: undefined },
          retorno: { hora: "", id: undefined },
          saida: { hora: "", id: undefined },
          observacao: "Folga",
          tipo: "Folga",
        };
      }
    }

    const JORNADA_PADRAO_SEG = 8 * 3600 + 48 * 60; // 08:48:00
    const linhas: LinhaTabela[] = Object.values(dias).map((linha) => {
      const entrada = parseFlexible(linha.entrada?.hora);
      const almoco = parseFlexible(linha.almoco?.hora);
      const retorno = parseFlexible(linha.retorno?.hora);
      const saida = parseFlexible(linha.saida?.hora);
      const dtDia = DateTime.fromISO(linha.data);

      let total = 0;

      if (ehNoturno) {
        // 🌙 Vigia Noturno — só Entrada e Saída
        if (entrada && saida) {
          if (saida < entrada) {
            total = saida.plus({ days: 1 }).diff(entrada, "seconds").seconds;
          } else {
            total = saida.diff(entrada, "seconds").seconds;
          }
        }
      } else {
        // ☀️ Vigia Diurno — 4 pontos
        if (entrada && almoco) total += almoco.diff(entrada, "seconds").seconds;
        if (retorno && saida) {
          if (saida < retorno) {
            total += saida.plus({ days: 1 }).diff(retorno, "seconds").seconds;
          } else {
            total += saida.diff(retorno, "seconds").seconds;
          }
        }
      }

      const fmtDur = (seg: number) =>
        DateTime.fromSeconds(Math.max(seg, 0)).toUTC().toFormat("HH:mm:ss");

      const totalStr = total > 0 ? fmtDur(total) : "";
      const bancoSeg = total - JORNADA_PADRAO_SEG;
      const bancoStrAbs = fmtDur(Math.abs(bancoSeg));

      // 🔸 Regras automáticas
      if (!entrada?.isValid && !saida?.isValid) {
        linha.tipo = "Folga";
        linha.totalHoras = "";
        linha.bancoHoras = "";
      } else {
        linha.totalHoras = totalStr;
        linha.bancoHoras = (bancoSeg >= 0 ? "+" : "-") + bancoStrAbs;
<<<<<<< HEAD
<<<<<<< HEAD
        linha.tipo = bancoSeg >= 0 ? "Haver" : "Haver";
=======
        linha.tipo = bancoSeg >= 0 ? "Haver" : "Compensada";
>>>>>>> 4b910443 (acrescentando função de gerar relatorio com regras para os vigias no sistema gestão banco de horas)
=======
        linha.tipo = bancoSeg >= 0 ? "Haver" : "Haver";
>>>>>>> 3a957813 (correção de logica)
      }

      linha.diaSemana = dtDia.setLocale("pt-BR").toFormat("ccc");
      return linha;
    });

    return linhas.sort((a, b) => (a.data > b.data ? 1 : -1));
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
      },
      saldoBancoFinal: "00:00:00",
      horasPagasHolerite: "00:00:00",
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
    const turno = cargo.toLowerCase().includes("noturno")
      ? "Noturno"
      : "Diurno";
    const mesAno = `${String(this.mesSelecionado).padStart(2, "0")}/${
      this.anoSelecionado
    }`;

    // === Cabeçalho da tabela ===
    const tabelaBody: any[] = [
      [
        { text: "Dia", bold: true, alignment: "center" },
        { text: "Entrada", bold: true, alignment: "center" },
        { text: "Almoço", bold: true, alignment: "center" },
        { text: "Retorno", bold: true, alignment: "center" },
        { text: "Saída", bold: true, alignment: "center" },
        { text: "Tipo", bold: true, alignment: "center" },
        { text: "Obs.", bold: true, alignment: "center" },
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
              : linha.tipo === "Folga"
              ? "gray"
              : "black",
        },
        { text: linha.observacao || "-", alignment: "center" },
      ]);
    });

    // === Monta o documento PDF ===
    const docDefinition: any = {
      content: [
        // ======= Cabeçalho principal =======
        {
          columns: [
            {
              text: "ESPELHO DO CARTÃO PONTO",
              style: "titulo",
              alignment: "left",
            },
            {
              text: mesAno,
              alignment: "right",
              fontSize: 12,
              bold: true,
            },
          ],
        },
        {
          canvas: [
            { type: "line", x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1 },
          ],
          margin: [0, 5, 0, 10],
        },

        // ======= Dados do funcionário =======
        {
          style: "dadosFuncionario",
          table: {
            widths: ["auto", "*", "auto", "*"],
            body: [
              [
                { text: "Funcionário:", bold: true },
                funcionario,
                { text: "Cargo:", bold: true },
                cargo,
              ],
              [
                { text: "Turno:", bold: true },
                turno,
                { text: "Mês/Ano:", bold: true },
                mesAno,
              ],
            ],
          },
          layout: "noBorders",
          margin: [0, 0, 0, 10],
        },

        // ======= Tabela de ponto =======
        {
          table: {
            headerRows: 1,
            widths: [
              45, // Dia
              60, // Entrada
              60, // Almoço
              60, // Retorno
              60, // Saída
              80, // Tipo
              "*", // Obs
            ],
            body: tabelaBody,
          },
          layout: {
            fillColor: (rowIndex: number) =>
              rowIndex === 0
                ? "#e0e0e0"
                : rowIndex % 2 === 0
                ? "#f9f9f9"
                : null,
            hLineColor: "#bfbfbf",
            vLineColor: "#bfbfbf",
          },
          margin: [0, 10, 0, 20],
        },

        // ======= Rodapé: assinatura =======
        {
          text: "_________________________________________\nAssinatura do Funcionário",
          alignment: "center",
          margin: [0, 10, 0, 0],
        },
      ],
      styles: {
        titulo: {
          fontSize: 16,
          bold: true,
          color: "#333333",
        },
        dadosFuncionario: {
          fontSize: 10,
          margin: [0, 5, 0, 5],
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
