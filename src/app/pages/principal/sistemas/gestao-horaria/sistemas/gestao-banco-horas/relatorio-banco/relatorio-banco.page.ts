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

  totalHaver: string = "00:00:00";
  totalHolerite: string = "00:00:00";
  totalCompensada: string = "00:00:00";
  totalBancoHoras: string = "00:00:00";
  totalBancoFinal: string = "00:00:00";
  horasHaverMesPassado: string = "00:00:00";
  tipo?: "Haver" | "Compensada" | "Falta" | "Holerite";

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
    const idfunc = this.funcionario.id;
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
          this.calcularTotaisGerais();
          console.log("Linhas geradas:", this.linhas);
        },

        error: (err) => {
          alert(err.error?.erro || "Erro ao buscar informações no servidor!");
        },
      });
  }

  processarRegistros(registros: RegistroPonto[]): LinhaTabela[] {
    const dias: { [data: string]: LinhaTabela } = {};

    // --- 1️⃣ Mapeia registros existentes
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

    // --- 2️⃣ Gera dias do mês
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

    // --- 3️⃣ Calcula totais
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

  // === 🔧 Recalcular e sincronizar horários no backend (inserir/atualizar)
  recalcularLinha(linha: LinhaTabela) {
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

    campos.forEach((campo, i) => {
      if (!campo?.hora) return;

      const payload = {
        idfunc: this.funcionario.id,
        nome: this.funcionario.nome,
        data: linha.data,
        hora: campo.hora,
        tipo_ponto: tipos[i],
      };

      if (campo.id) {
        this.service
          .atualizarHorario({ id: campo.id, hora: campo.hora })
          .subscribe({
            next: () => console.log(`Horário ID ${campo.id} atualizado.`),
            error: (err) => console.error("Erro ao atualizar horário:", err),
          });
      } else {
        this.service.inserirHorario(payload).subscribe({
          next: (res: any) => {
            console.log(`Novo horário inserido ID ${res.id}`);
            campo.id = res.id;
          },
          error: (err) => console.error("Erro ao inserir horário:", err),
        });
      }
    });

    this.calcularTotaisGerais();
  }

  calcularTotaisGerais() {
    let totalHaverSeg = 0;
    let totalCompSeg = 0;
    let totalHoleriteSeg = 0;
    const limiteHaverSeg = 1 * 3600 + 16 * 60;

    for (const linha of this.linhas) {
      const banco = linha.bancoHoras;
      if (!banco) continue;

      const valor = banco.replace(/[+-]/, "").trim();
      const dt = DateTime.fromFormat(valor, "HH:mm:ss");
      if (!dt.isValid) continue;

      const segundos = dt.hour * 3600 + dt.minute * 60 + dt.second;
      if (linha.tipo === "Holerite") {
        totalHoleriteSeg += segundos;
        continue;
      }
      if (banco.startsWith("-")) {
        totalCompSeg += segundos;
        continue;
      }
      if (banco.startsWith("+")) {
        if (segundos <= limiteHaverSeg) totalHaverSeg += segundos;
        else totalHoleriteSeg += segundos;
      }
    }

    const haverDur = DateTime.fromSeconds(totalHaverSeg).toUTC();
    const compDur = DateTime.fromSeconds(totalCompSeg).toUTC();
    const holeriteDur = DateTime.fromSeconds(totalHoleriteSeg).toUTC();

    this.totalHaver = haverDur.toFormat("HH:mm:ss");
    this.totalCompensada = compDur.toFormat("HH:mm:ss");
    this.totalHolerite = holeriteDur.toFormat("HH:mm:ss");

    const baseDt = DateTime.fromFormat(this.horasHaverMesPassado, "HH:mm:ss");
    const baseSeg = baseDt.isValid
      ? baseDt.hour * 3600 + baseDt.minute * 60 + baseDt.second
      : 0;

    const bancoSeg = baseSeg + totalHaverSeg - totalHoleriteSeg;
    const bancoDur = DateTime.fromSeconds(Math.abs(bancoSeg)).toUTC();
    this.totalBancoHoras =
      (bancoSeg >= 0 ? "+" : "-") + bancoDur.toFormat("HH:mm:ss");

    const bancoFinalSeg = bancoSeg - totalCompSeg;
    const bancoFinalDur = DateTime.fromSeconds(Math.abs(bancoFinalSeg)).toUTC();
    this.totalBancoFinal =
      (bancoFinalSeg >= 0 ? "+" : "-") + bancoFinalDur.toFormat("HH:mm:ss");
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
}
