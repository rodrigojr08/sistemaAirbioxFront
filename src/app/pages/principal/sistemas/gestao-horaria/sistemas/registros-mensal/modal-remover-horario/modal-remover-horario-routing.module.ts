import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalRemoverHorarioPage } from './modal-remover-horario.page';

const routes: Routes = [
  {
    path: '',
    component: ModalRemoverHorarioPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalRemoverHorarioPageRoutingModule {}
