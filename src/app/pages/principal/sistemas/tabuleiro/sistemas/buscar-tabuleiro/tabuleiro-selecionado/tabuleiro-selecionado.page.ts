import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { TabuleiroService } from "../../../services/tabuleiro.service";
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

// suporta TODOS os formatos de bundle (Webpack / Vite / Angular)
const vfs =
  (pdfFonts as any)?.pdfMake?.vfs ||
  (pdfFonts as any)?.vfs;

(pdfMake as any).vfs = vfs;

@Component({
  selector: "app-tabuleiro-selecionado",
  templateUrl: "./tabuleiro-selecionado.page.html",
  styleUrls: ["./tabuleiro-selecionado.page.scss"],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class TabuleiroSelecionadoPage implements OnInit {
  @Input() idTabuleiro: any = 0;
  @Input() status: any;
  @Output() voltarPagAnterior = new EventEmitter<any>();
  balcao: boolean = false;
  dadosTabuleiro: any;
  tabuleiro: any;
  tabuleiro_venda: any;
  tabuleiro_vazio_cheio: any;
  tabuleiro_carga: any;
  total_carga: number = 0;
  total_vendas: number = 0;
  total_vazio_cheio: number = 0;
  id_vendas: any;

  constructor(private service: TabuleiroService) {}

  ngOnInit() {
    this.buscarTabuleiroSelecionado();
  }

  buscarTabuleiroSelecionado() {
    this.service.selecionarTabuleiro(this.idTabuleiro).subscribe({
      next: (res: any) => {
        debugger;
        this.balcao = res.balcao;
        this.dadosTabuleiro = res;
        this.tabuleiro_venda = res.dados_venda;
        this.tabuleiro_vazio_cheio = res.dados_vazio_cheio;
        this.tabuleiro_carga = res.dados_carga;
        this.total_carga = res.total_carga;
        this.total_vendas = res.total_venda;
        this.total_vazio_cheio = res.total_vazio_cheio;
        this.id_vendas = res.id_vendas;
        if (this.tabuleiro_venda != null) {
          this.tabuleiro = this.tabuleiro_venda;
        } else if (
          this.tabuleiro_venda == null &&
          this.tabuleiro_vazio_cheio != null
        ) {
          this.tabuleiro = this.tabuleiro_vazio_cheio;
        } else if (
          this.tabuleiro_venda == null &&
          this.tabuleiro_vazio_cheio == null &&
          this.tabuleiro_carga != null
        ) {
          this.tabuleiro = this.tabuleiro_carga;
        }
      },
      error: (err) => {
        console.log("Erro ao buscar tabuleiros", err);
      },
    });
  }

  voltarPaginaAnterior() {
    this.voltarPagAnterior.emit();
  }

  gerarPdfTabuleiro() {
  if (!this.tabuleiro || this.tabuleiro.length === 0) {
    alert('Nenhum dado para gerar o PDF!');
    return;
  }

  const d = this.dadosTabuleiro ?? {};
  let headerLines: any;
  if(!d.balcao){
   headerLines = [
    { text: (d.cidade ?? '').toString().toUpperCase(), fontSize: 10, bold: true, margin: [0, 0, 0, 6] },
    { text: [{ text: 'Motorista: ', bold: true }, (d.motorista ?? '-')], margin: [0, 0, 0, 2], fontSize: 8 },
    { text: [{ text: 'Placa: ', bold: true }, (d.placa ?? '-')], margin: [0, 0, 0, 2], fontSize: 8 },
    { text: [{ text: 'Saída: ', bold: true }, `${d.data_saida_filtrado ?? '-'} - ${d.horario_saida ?? '-'}`], margin: [0, 0, 0, 2], fontSize: 8 },
    { text: [{ text: 'Retorno: ', bold: true }, `${d.data_retorno_filtrado ?? '-'} - ${d.horario_retorno ?? '-'}`], margin: [0, 0, 0, 2], fontSize: 8 },
    { text: [{ text: 'Conferente Saída: ', bold: true }, (d.conferente_saida_nome ?? '-')], margin: [0, 0, 0, 2], fontSize: 8 },
    { text: [{ text: 'Conferente Retorno: ', bold: true }, (d.conferente_retorno_nome ?? '-')], margin: [0, 0, 0, 8], fontSize: 8 },
  ];
}else {
    headerLines = [
    { text: ('BALCÃO').toString().toUpperCase(), fontSize: 10, bold: true, margin: [0, 0, 0, 6] },
    { text: [{ text: 'Conferente: ', bold: true }, (d.conferente_finalizacao_nome ?? '-')], margin: [0, 0, 0, 8], fontSize: 8 },
  ];
}
  const body: any[] = [
    [
      { text: 'Tipo', bold: true, fontSize: 7 },
      { text: 'Carga', bold: true, alignment: 'center', fontSize: 7 },
      { text: 'Venda', bold: true, alignment: 'center', fontSize: 7 },
      { text: 'Vazio', bold: true, alignment: 'center', fontSize: 7 },
      { text: 'Cheio', bold: true, alignment: 'center', fontSize: 7 },
      { text: 'Credito', bold: true, alignment: 'center', fontSize: 7 },
      { text: 'Emprestimo', bold: true, alignment: 'center', fontSize: 7 },
      { text: 'Retirada', bold: true, alignment: 'center', fontSize: 7 },
    ],
  ];

  // linhas
  this.tabuleiro.forEach((item: any) => {
    const tipo = `${item.tipo ?? ''} ${item.tamanho ?? ''}${item.unidade_medida ?? ''} ${item.tipo_cilindro ?? ''}`.trim();

    body.push([
      { text: tipo, fontSize: 7 },
      { text: String(item.quantidade ?? 0), alignment: 'center', fontSize: 7 },
      { text: String(item.venda ?? 0), alignment: 'center', fontSize: 7 },
      { text: String(item.vazio ?? 0), alignment: 'center', fontSize: 7 },
      { text: String(item.cheio ?? 0), alignment: 'center', fontSize: 7 },
      { text: String(item.credito ?? ""), alignment: 'center', fontSize: 7 },
      { text: String(item.emprestimo ?? ""), alignment: 'center', fontSize: 7 },
      { text: String(item.retirada ?? ""), alignment: 'center', fontSize: 7 },
    ]);
  });

  // total
  body.push([
    { text: 'Total:', bold: true, fontSize: 7 },
    { text: String(this.total_carga ?? 0), bold: true, alignment: 'center', fontSize: 7 },
    { text: String(this.total_vendas ?? 0), bold: true, alignment: 'center', fontSize: 7 },
    { text: String(this.total_vazio_cheio ?? ""), bold: true, alignment: 'center', fontSize: 7 },
    { text: '', colSpan: 4 }, {}, {}, {}
  ]);

  // ==== IDs de venda (embaixo da tabela) ====
  const vendasPdf = (this.id_vendas ?? []).map((v: any) => {
    const id = typeof v === 'object' && v !== null ? (v.id ?? v) : v;
    return { text: `Id Venda: ${id}`, fontSize: 8, margin: [0, 2, 0, 0] };
  });

  const docDefinition: any = {
    pageSize: 'A4',
    pageOrientation: 'portrait',
    pageMargins: [20, 20, 20, 20],
    defaultStyle: { fontSize: 7 },

    content: [
      ...headerLines,

      {
        table: {
          headerRows: 1,
          // mais compacto para retrato (8 colunas)
          widths: ['*', 26, 26, 26, 26, 34, 40, 34],
          body,
        },
        layout: {
          fillColor: (rowIndex: number) => (rowIndex === 0 ? '#eaeaea' : null),
          hLineColor: () => '#6c6c6c',
          vLineColor: () => '#6c6c6c',
          paddingLeft: () => 3,
          paddingRight: () => 3,
          paddingTop: () => 2,
          paddingBottom: () => 2,
        },
        margin: [0, 0, 0, 10],
      },

      // título opcional
      ...(vendasPdf.length
        ? [
            { text: 'IDs de Venda', bold: true, fontSize: 8, margin: [0, 4, 0, 2] },
            { stack: vendasPdf }
          ]
        : []),
    ],
  };

  pdfMake.createPdf(docDefinition).open();
  }
}
