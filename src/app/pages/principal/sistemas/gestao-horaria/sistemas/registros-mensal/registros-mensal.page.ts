import { Component, OnInit } from "@angular/core";
import { ModalController } from "@ionic/angular";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { ModalAdicionarHorarioPage } from "./modal-adicionar-horario/modal-adicionar-horario.page";
import { ModalRemoverHorarioPage } from "./modal-remover-horario/modal-remover-horario.page";
import { RegistrosService } from "src/app/pages/principal/sistemas/gestao-horaria/services/registros.service";
import { Registro } from "src/app/pages/principal/sistemas/gestao-horaria/models/registro.model";
import { RegistrosApiService } from "../../services/registros-api.service";
import { LoadingService } from "src/app/services/loading.service";

// Import do Angular CDK
import { ScrollingModule } from "@angular/cdk/scrolling";

@Component({
  selector: "app-registros-mensal",
  templateUrl: "./registros-mensal.page.html",
  styleUrls: ["./registros-mensal.page.scss"],
  imports: [SHARED_IMPORTS, ScrollingModule], // ✅ importa ScrollingModule
  standalone: true,
})
export class RegistrosMensalPage implements OnInit {
  arquivoCarregado: boolean = false;
  tabelaSalva: boolean = false;
  mensagemSucesso: string | null = null;
  linhasInseridas: string | null = null;
  linhasComEspaco: any[] = [];

  constructor(
    private modalCtrl: ModalController,
    private registrosService: RegistrosService,
    private registrosApi: RegistrosApiService,
    private loading: LoadingService
  ) {}

  ngOnInit() {}

  private atualizarLinhasComEspaco() {
    const v: Registro[] = this.registrosService.getAll() ?? [];
    const resultado: any[] = [];

    let i = 0;
    while (i < v.length) {
      const grupoId = v[i].id;
      let j = i;

      while (j < v.length && v[j].id === grupoId) {
        j++;
      }

      const tamanhoGrupo = j - i;
      const grupoTemMenosDe4 = tamanhoGrupo < 4;
      const grupoTemMaisDe4 = tamanhoGrupo > 4;

      for (let k = i; k < j; k++) {
        resultado.push({
          ...v[k],
          chaveUnica: `${v[k].id}-${v[k].data}-${v[k].hora}-${k}`,
          breakAbove: k > 0 && v[k].id !== v[k - 1].id,
          mostrarBotaoAdicionar: grupoTemMenosDe4 && k === j - 1,
          mostrarBotaoRemover: grupoTemMaisDe4 && k === j - 1,
        });
      }

      i = j;
    }

    this.linhasComEspaco = resultado;
  }

  private parseLinha(linha: string): Registro | null {
    linha = linha.trim();

    const matchId = linha.match(/^(\d+)\s+/);
    if (!matchId) return null;
    const id = matchId[1];
    linha = linha.slice(matchId[0].length);

    const matchDept = linha.match(/(Not\s+Set\d+)/i);
    if (!matchDept) return null;
    const departamento = matchDept[1];
    const nome = linha.slice(0, matchDept.index).trim();
    linha = linha.slice(matchDept.index! + matchDept[0].length).trim();

    const data = linha.slice(0, 10);
    linha = linha.slice(10).trim();

    const hora = linha.slice(0, 8);
    linha = linha.slice(8).trim();

    const maquina = linha.trim();

    return { id, nome, departamento, data, hora, maquina };
  }

  processarArquivo(conteudo: string) {
    const linhas = conteudo.split("\n").filter((l) => l.trim() !== "");
    const registros: Registro[] = [];

    linhas.forEach((linha: string) => {
      const r = this.parseLinha(linha);
      if (r) registros.push(r);
    });

    this.registrosService.setRegistros(registros);
    this.ordenarRegistros();
  }

  ordenarRegistros() {
    const registrosOrdenados: Registro[] = [
      ...this.registrosService.getAll(),
    ].sort((a: Registro, b: Registro) => {
      if (a.data !== b.data) return a.data.localeCompare(b.data);
      if (a.id !== b.id) return Number(a.id) - Number(b.id);
      return a.hora.localeCompare(b.hora);
    });

    this.registrosService.setRegistros(registrosOrdenados);
    this.atualizarLinhasComEspaco();
    this.loading.hide();
    this.arquivoCarregado = true;
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.loading.show("Carregando...");
      const reader = new FileReader();
      reader.onload = () => {
        const conteudo = reader.result as string;
        this.processarArquivo(conteudo);
      };
      reader.readAsText(file);
    }
  }

  async abrirModalAdicionar(
    idFunc: string,
    nomeFunc: string,
    departamentoFunc: string,
    dataPonto: string,
    maquinaFunc: string
  ) {
    const modal = await this.modalCtrl.create({
      component: ModalAdicionarHorarioPage,
      componentProps: {
        id: idFunc,
        nome: nomeFunc,
        departamento: departamentoFunc,
        data: dataPonto,
        maquina: maquinaFunc,
      },
    });

    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === "confirm" && data) {
      const registros = this.registrosService.getAll();
      registros.push({
        id: idFunc,
        nome: nomeFunc,
        departamento: data.departamento || "",
        data: data.data,
        hora: data.hora,
        maquina: data.maquina || "",
      });
      this.registrosService.setRegistros(registros);
      this.ordenarRegistros();
    }
  }

  async abrirModalRemover(idFunc: string, dataFunc: string) {
    const modal = await this.modalCtrl.create({
      component: ModalRemoverHorarioPage,
      componentProps: { id: idFunc, data: dataFunc },
    });

    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === "confirm" && data) {
      const registros = this.registrosService.getAll();
      const index = registros.findIndex(
        (r: Registro) =>
          r.id === data.id && r.data === data.data && r.hora === data.hora
      );

      if (index >= 0) {
        registros.splice(index, 1);
        this.registrosService.setRegistros(registros);
        this.ordenarRegistros();
      }
    }
  }

  private normalizarHora(hora: string): string {
    if (/^\d{2}:\d{2}:\d{2}$/.test(hora)) return hora;
    if (/^\d{1,2}:\d{2}$/.test(hora)) return hora.padStart(5, "0") + ":00";
    return "00:00:00";
  }

  enviarParaBackend() {
    const registros = this.registrosService.getAll();
    const payload = registros.map((r) => ({
      id: r.id,
      nome: r.nome,
      data: r.data,
      hora: this.normalizarHora(r.hora),
    }));

    this.loading.show("Carregando...");
    this.registrosApi.enviarRegistros(payload).subscribe({
      next: (res) => {
        if (res.sucesso) {
          if (parseInt(res.inseridos) > 0) {
            this.mensagemSucesso = "Registros salvos com sucesso!";
            this.linhasInseridas = `Inseridos: ${res.inseridos}`;
          } else {
            this.mensagemSucesso = "Nenhuma linha Inserida!";
            this.linhasInseridas = `Inseridos: ${res.inseridos}`;
          }
        } else {
          this.mensagemSucesso = `Falha ao salvar os registros.`;
          this.linhasComEspaco = [];
          this.arquivoCarregado = false;
          this.tabelaSalva = false;
        }
        this.linhasComEspaco = [];
        this.tabelaSalva = true;
        this.loading.hide();
      },
      error: (err) => {
        this.mensagemSucesso = `Erro ao enviar registros: ${
          err.message || err
        }`;
        this.linhasComEspaco = [];
        this.arquivoCarregado = false;
        this.tabelaSalva = false;
        this.loading.hide();
      },
    });
  }

  cancelar() {
    this.linhasComEspaco = [];
    this.arquivoCarregado = false;
    this.tabelaSalva = false;
  }
}
