import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalAdicionarHorarioPage } from './modal-adicionar-horario.page';

const routes: Routes = [
  {
    path: '',
    component: ModalAdicionarHorarioPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalAdicionarHorarioPageRoutingModule {}
