import { Component, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { MapaService } from "../../services/mapa.service";
import { DatePipe } from "@angular/common";
import { MapaSelecionadoPage } from "./mapa-selecionado/mapa-selecionado.page";
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

// suporta TODOS os formatos de bundle (Webpack / Vite / Angular)
const vfs =
  (pdfFonts as any)?.pdfMake?.vfs ||
  (pdfFonts as any)?.vfs;

(pdfMake as any).vfs = vfs;

@Component({
  selector: "app-editar-mapa",
  templateUrl: "./editar-mapa.page.html",
  styleUrls: ["./editar-mapa.page.scss"],
  imports: [SHARED_IMPORTS, MapaSelecionadoPage],
  standalone: true,
})
export class EditarMapaPage implements OnInit {
  mapas: any;
  formData!: FormGroup;
  dateNow: any;
  botaoLimparFiltro: boolean = true;
  @Output() id_mapa: any;
  constructor(
    private formBuilder: FormBuilder,
    private service: MapaService,
  ) {}

  ionViewWillEnter() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarMapas();
    this.id_mapa = null;
  }

  ngOnInit() {
    this.dateNow = new Date().toISOString().split("T")[0];
    this.criarForm();
    this.buscarMapas();
  }

  criarForm() {
    this.formData = this.formBuilder.group({
      data: [this.dateNow],
      cidade: [null],
    });
  }

  buscarMapas() {
    this.service.buscarMapas().subscribe({
      next: (res: any) => {
        debugger;
        this.mapas = res;
      },
      error: (err: any) => {
        alert(err.error.error || "Erro ao carregar");
      },
    });
  }

  selecionarMapa(id: any) {
    this.id_mapa = id;
  }

  setData(data: any) {
    const iso = data.detail.value as string;

    console.log("RAW value:", iso);
    console.log("slice(0,10):", iso?.substring(0, 10));
    const pgDate = iso?.substring(0, 10);
    this.formData.controls["data"].setValue(pgDate);
  }

  filtrarMapas() {
    this.service
      .buscarMapasComFiltro(
        this.formData.value.data,
        this.formData.value.cidade,
      )
      .subscribe({
        next: (res: any) => {
          debugger;
          this.mapas = res;
          this.botaoLimparFiltro = true;
        },
        error: (err: any) => {
          alert(err.error.error || "Erro ao filtrar");
        },
      });
  }

  limparFiltro() {
    this.buscarMapas();
    this.botaoLimparFiltro = false;
  }

  cancelaEdicao(dados: any) {
    if (dados) {
      this.id_mapa = null;
      this.limparFiltro();
    }
  }

  gerarPdfMapasEmGrade() {
  if (!this.mapas || this.mapas.length === 0) {
    alert("Nenhum dado para gerar o PDF!");
    return;
  }

  const COLS = 2; // 2 ou 3 (quanto mais, menor fica cada tabela)
  const pageMargins = [14, 14, 14, 14];

  // ---------- helpers ----------
  const chunk = (arr: any[], size: number) => {
    const out: any[] = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
  };

  const normalizeText = (v: any) => (v ?? "-").toString();

  const buildMiniCard = (mapa: any) => {
    const status = (mapa.status ?? "").toString().toLowerCase();
    const statusLabel = status.includes("editavel") ? "Pré Mapa"
                      : status.includes("finalizado") ? "Finalizado"
                      : (mapa.status ?? "-");

    // linhas dos gases (somente quantidade > 0)
    const gases = (mapa.dados ?? []).filter((g: any) => (g?.quantidade ?? 0) > 0);

    // monta body da tabelinha (bem compacta)
    const body: any[] = [
      [
        { text: "Gás", bold: true, fontSize: 6 },
        { text: "Qtd", bold: true, fontSize: 6, alignment: "center" },
        { text: "Obs", bold: true, fontSize: 6 }
      ],
    ];

    gases.forEach((g: any) => {
      const gasLabel = `${normalizeText(g.tipo)} - ${normalizeText(g.tamanho)} ${normalizeText(g.unidade_medida)} - ${normalizeText(g.tipo_cilindro)}`.trim();
      body.push([
        { text: gasLabel, fontSize: 6 },
        { text: String(g.quantidade ?? 0), fontSize: 6, alignment: "center" },
        { text: normalizeText(g.observacao), fontSize: 6 }
      ]);
    });

    // se não tiver gases, coloca uma linha
    if (gases.length === 0) {
      body.push([
        { text: "Sem itens", fontSize: 6, colSpan: 3, alignment: "center" },
        {},
        {}
      ]);
    }

    // “mini-card” (stack)
    return {
      stack: [
        {
          text: `${normalizeText(mapa.cidade).toUpperCase()} • ${statusLabel}`,
          fontSize: 8,
          bold: true,
          margin: [0, 0, 0, 3],
        },
        {
          text: [
            { text: "Data: ", bold: true }, normalizeText(mapa.data),
            "   ",
            { text: "Placa: ", bold: true }, normalizeText(mapa.placa),
          ],
          fontSize: 6,
          margin: [0, 0, 0, 1],
        },
        {
          text: [{ text: "Motorista: ", bold: true }, normalizeText(mapa.motorista)],
          fontSize: 6,
          margin: [0, 0, 0, 3],
        },
        {
          table: {
            headerRows: 1,
            widths: ["*", 18, "*"],
            body,
          },
          layout: {
            fillColor: (rowIndex: number) => (rowIndex === 0 ? "#efefef" : null),
            hLineColor: () => "#777",
            vLineColor: () => "#777",
            paddingLeft: () => 2,
            paddingRight: () => 2,
            paddingTop: () => 1,
            paddingBottom: () => 1,
          },
          margin: [0, 0, 0, 3],
        },
        {
          text: [{ text: "Total: ", bold: true }, String(mapa.quantidade_total ?? 0)],
          fontSize: 7,
          margin: [0, 0, 0, 0],
        }
      ],
      // “borda” do mini-card
      margin: [0, 0, 0, 10],
      style: "miniCardBox",
    };
  };

  // ---------- monta cards ----------
  const cards = this.mapas
    .filter((m: any) => (m?.dados?.length ?? 0) > 0) // igual seu HTML
    .map((m: any) => buildMiniCard(m));

  // ---------- organiza em linhas de COLS colunas ----------
  const rows = chunk(cards, COLS);

  const content: any[] = [];
  rows.forEach((rowCards) => {
    // completa com “vazio” pra não quebrar layout na última linha
    while (rowCards.length < COLS) rowCards.push({ text: "" });

    content.push({
      columns: rowCards.map((c: any) => ({
        width: "*",
        stack: [c],
      })),
      columnGap: 10,
    });
  });

  const docDefinition: any = {
    pageSize: "A4",
    pageOrientation: "portrait",
    pageMargins,
    defaultStyle: { fontSize: 6 },
    styles: {
      miniCardBox: {
        // pdfMake não tem "border-radius", mas dá pra simular com layout de tabela
      },
    },
    content: [
      { text: "MAPAS (grade)", bold: true, fontSize: 10, margin: [0, 0, 0, 10] },
      ...content,
    ],
  };

  // “caixa” visual (borda) usando background via table wrapper (truque)
  // Se você quiser a borda real, dá pra envolver cada mini-card em uma table 1x1.
  // Se quiser, eu já te mando essa variação também.

  pdfMake.createPdf(docDefinition).open();
}
}
