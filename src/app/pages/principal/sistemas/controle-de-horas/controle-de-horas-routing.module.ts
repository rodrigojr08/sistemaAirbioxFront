import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ControleDeHorasPage } from './controle-de-horas.page';

const routes: Routes = [
  {
    path: '',
    component: ControleDeHorasPage
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ControleDeHorasPageRoutingModule {}
