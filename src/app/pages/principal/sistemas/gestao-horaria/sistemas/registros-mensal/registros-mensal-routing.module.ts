import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrosMensalPage } from './registros-mensal.page';

const routes: Routes = [
  {
    path: '',
    component: RegistrosMensalPage
  },
  {
    path: 'modal-adicionar-horario',
    loadChildren: () => import('./modal-adicionar-horario/modal-adicionar-horario.page').then( m => m.ModalAdicionarHorarioPage)
  },
  {
    path: 'modal-remover-horario',
    loadChildren: () => import('./modal-remover-horario/modal-remover-horario.page').then( m => m.ModalRemoverHorarioPage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistrosMensalPageRoutingModule {}
