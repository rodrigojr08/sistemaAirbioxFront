import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from 'src/app/shared/shared-imports';

@Component({
  selector: 'app-registros-mensal',
  templateUrl: './registros-mensal.page.html',
  styleUrls: ['./registros-mensal.page.scss'],
    imports: [SHARED_IMPORTS],
    standalone: true,
})
export class RegistrosMensalPage implements OnInit {

 formulario!: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.formulario = this.formBuilder.group({
      registros: this.formBuilder.array([])
    });
  }

  get registros(): FormArray {
    return this.formulario.get('registros') as FormArray;
  }

  // === NOVA FUNÇÃO DE PARSE ===
  private parseLinha(linha: string) {
    linha = linha.trim();

    // 1. ID
    const matchId = linha.match(/^(\d+)\s+/);
    if (!matchId) return null;
    const id = matchId[1];
    linha = linha.slice(matchId[0].length);

    // 2. Departamento (padrão Not SetX)
    const matchDept = linha.match(/(Not\s+Set\d+)/i);
    if (!matchDept) return null;
    const departamento = matchDept[1];
    const nome = linha.slice(0, matchDept.index).trim();
    linha = linha.slice(matchDept.index! + matchDept[0].length).trim();

    // 3. Data (10 caracteres fixos)
    const data = linha.slice(0, 10);
    linha = linha.slice(10).trim();

    // 4. Hora (8 caracteres fixos)
    const hora = linha.slice(0, 8);
    linha = linha.slice(8).trim();

    // 5. Máquina (resto da linha)
    const maquina = linha.trim();

    return { id, nome, departamento, data, hora, maquina };
  }

  // === PROCESSA O ARQUIVO TXT ===
  processarArquivo(conteudo: string) {
    const linhas = conteudo.split('\n').filter(l => l.trim() !== '');
    this.registros.clear();

    linhas.forEach(linha => {
      const r = this.parseLinha(linha);
      if (!r) return; // ignora linhas inválidas

      const registro = this.formBuilder.group({
        id: [r.id, Validators.required],
        nome: [r.nome, Validators.required],
        departamento: [r.departamento],
        data: [r.data, Validators.required],
        hora: [r.hora, Validators.required],
        maquina: [r.maquina]
      });

      this.registros.push(registro);
    });

    this.ordenarRegistros();
  }

  // === ORDENA POR DATA > ID > HORA ===
  ordenarRegistros() {
    const registrosOrdenados = this.registros.value.sort((a: any, b: any) => {
      if (a.data !== b.data) return a.data.localeCompare(b.data);
      if (a.id !== b.id) return Number(a.id) - Number(b.id);
      return a.hora.localeCompare(b.hora);
    });

    this.registros.clear();
    registrosOrdenados.forEach((r: any) =>
      this.registros.push(this.formBuilder.group(r))
    );
    debugger;
  }

  // === LÊ O ARQUIVO ===
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const conteudo = reader.result as string;
        this.processarArquivo(conteudo);
      };
      reader.readAsText(file);
    }
  }


}
