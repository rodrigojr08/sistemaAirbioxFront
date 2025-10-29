import { Component, OnInit } from "@angular/core";
<<<<<<< HEAD
<<<<<<< HEAD
import { ModalController } from '@ionic/angular/standalone';
=======
import { ModalController } from "@ionic/angular";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
import { ModalController } from '@ionic/angular/standalone';
>>>>>>> b2f94cef (correção no import do modal)
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";
import { ModalAdicionarHorarioPage } from "./modal-adicionar-horario/modal-adicionar-horario.page";
import { ModalRemoverHorarioPage } from "./modal-remover-horario/modal-remover-horario.page";
import { RegistrosService } from "src/app/pages/principal/sistemas/gestao-horaria/services/registros.service";
import { Registro } from "src/app/pages/principal/sistemas/gestao-horaria/models/registro.model";
import { RegistrosApiService } from "../../services/registros-api.service";
import { LoadingService } from "src/app/services/loading.service";
<<<<<<< HEAD
<<<<<<< HEAD
import { ScrollingModule } from "@angular/cdk/scrolling";
import { firstValueFrom } from "rxjs";
=======

// Import do Angular CDK
import { ScrollingModule } from "@angular/cdk/scrolling";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
import { ScrollingModule } from "@angular/cdk/scrolling";
import { firstValueFrom } from "rxjs";
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)

@Component({
  selector: "app-registros-mensal",
  templateUrl: "./registros-mensal.page.html",
  styleUrls: ["./registros-mensal.page.scss"],
<<<<<<< HEAD
<<<<<<< HEAD
  imports: [SHARED_IMPORTS, ScrollingModule],
=======
  imports: [SHARED_IMPORTS, ScrollingModule], // ✅ importa ScrollingModule
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
  imports: [SHARED_IMPORTS, ScrollingModule],
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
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

<<<<<<< HEAD
<<<<<<< HEAD
    const classificados = this.classificarRegistros(registrosOrdenados);

    this.registrosService.setRegistros(classificados);
=======
    this.registrosService.setRegistros(registrosOrdenados);
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
    const classificados = this.classificarRegistros(registrosOrdenados);

    this.registrosService.setRegistros(classificados);
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
    this.atualizarLinhasComEspaco();
    this.loading.hide();
    this.arquivoCarregado = true;
  }

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
  private classificarRegistros(registros: Registro[]): Registro[] {
    const classificados: Registro[] = [];
    const grupos: { [key: string]: Registro[] } = {};

    registros.forEach((r) => {
      const chave = `${r.id}-${r.data}`;
      if (!grupos[chave]) grupos[chave] = [];
      grupos[chave].push(r);
    });

    Object.values(grupos).forEach((grupo) => {
      grupo.sort((a, b) => a.hora.localeCompare(b.hora));

      grupo.forEach((r, index) => {
        let tipo = "Extra";
        if (index === 0) tipo = "Entrada";
        else if (index === 1) tipo = "Saída Almoço";
        else if (index === 2) tipo = "Retorno Almoço";
        else if (index === 3) tipo = "Saída Final";

        classificados.push({ ...r, tipo_ponto: tipo });
      });
    });

    return classificados;
  }

<<<<<<< HEAD
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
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
<<<<<<< HEAD
<<<<<<< HEAD
        tipo_ponto: "Extra", // sempre válido
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
        tipo_ponto: "Extra", // sempre válido
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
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

<<<<<<< HEAD
<<<<<<< HEAD
async enviarParaBackend() {
  const registros = this.registrosService.getAll();

  const payload = registros.map((r) => ({
    id: r.id,
    nome: r.nome,
    data: r.data,
    hora: this.normalizarHora(r.hora),
    tipo_ponto: r.tipo_ponto || "Extra",
  }));

  const lote = 500;
  let totalInseridos = 0;
  let lotesConcluidos = 0;
  const totalLotes = Math.ceil(payload.length / lote);

  this.loading.show("Carregando...");

  // função auxiliar pra enviar cada lote
  const enviarLote = (chunk: any[], indice: number) => {
    this.registrosApi.enviarRegistros(chunk).subscribe({
      next: (res: any) => {
        if (res.sucesso) {
          totalInseridos += parseInt(res.inseridos || 0, 10);
        } else {
          alert(res.error);
<<<<<<< HEAD
        }

        // incrementa contagem de lotes finalizados
        lotesConcluidos++;
        if (lotesConcluidos === totalLotes) {
          this.loading.hide();
          this.finalizarEnvio(totalInseridos);
        }
      },
      error: (err) => {
        alert(err.error?.erro || "Erro ao enviar registros para o servidor.");

        lotesConcluidos++;
        if (lotesConcluidos === totalLotes) {
          this.loading.hide();
          this.finalizarEnvio(totalInseridos);
        }
      },
    });
  };

  // envia cada lote
  for (let i = 0; i < payload.length; i += lote) {
    const chunk = payload.slice(i, i + lote);
    enviarLote(chunk, i / lote);
  }
}

  // função auxiliar para mostrar mensagem final
  private finalizarEnvio(totalInseridos: number) {
    if (totalInseridos > 0) {
      this.mensagemSucesso = "Registros salvos com sucesso!";
      this.linhasInseridas = `Inseridos: ${totalInseridos}`;
    } else {
      this.mensagemSucesso = "Nenhuma linha inserida!";
      this.linhasInseridas = `Inseridos: 0`;
    }

    this.linhasComEspaco = [];
    this.tabelaSalva = true;
=======
  enviarParaBackend() {
    const registros = this.registrosService.getAll();
    const payload = registros.map((r) => ({
      id: r.id,
      nome: r.nome,
      data: r.data,
      hora: this.normalizarHora(r.hora),
    }));
=======
async enviarParaBackend() {
  const registros = this.registrosService.getAll();
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)

  const payload = registros.map((r) => ({
    id: r.id,
    nome: r.nome,
    data: r.data,
    hora: this.normalizarHora(r.hora),
    tipo_ponto: r.tipo_ponto || "Extra",
  }));

  const lote = 500;
  let totalInseridos = 0;
  let lotesConcluidos = 0;
  const totalLotes = Math.ceil(payload.length / lote);

  this.loading.show("Carregando...");

  // função auxiliar pra enviar cada lote
  const enviarLote = (chunk: any[], indice: number) => {
    this.registrosApi.enviarRegistros(chunk).subscribe({
      next: (res: any) => {
        if (res.sucesso) {
          totalInseridos += parseInt(res.inseridos || 0, 10);
        } else {
          alert(`Falha ao enviar o lote ${indice + 1}.`);
=======
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
        }

        // incrementa contagem de lotes finalizados
        lotesConcluidos++;
        if (lotesConcluidos === totalLotes) {
          this.loading.hide();
          this.finalizarEnvio(totalInseridos);
        }
      },
      error: (err) => {
        alert(err.error?.erro || "Erro ao enviar registros para o servidor.");

        lotesConcluidos++;
        if (lotesConcluidos === totalLotes) {
          this.loading.hide();
          this.finalizarEnvio(totalInseridos);
        }
      },
    });
<<<<<<< HEAD
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
  };

  // envia cada lote
  for (let i = 0; i < payload.length; i += lote) {
    const chunk = payload.slice(i, i + lote);
    enviarLote(chunk, i / lote);
  }
}

  // função auxiliar para mostrar mensagem final
  private finalizarEnvio(totalInseridos: number) {
    if (totalInseridos > 0) {
      this.mensagemSucesso = "Registros salvos com sucesso!";
      this.linhasInseridas = `Inseridos: ${totalInseridos}`;
    } else {
      this.mensagemSucesso = "Nenhuma linha inserida!";
      this.linhasInseridas = `Inseridos: 0`;
    }

    this.linhasComEspaco = [];
    this.tabelaSalva = true;
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
  }

  cancelar() {
    this.linhasComEspaco = [];
    this.arquivoCarregado = false;
    this.tabelaSalva = false;
  }
}
