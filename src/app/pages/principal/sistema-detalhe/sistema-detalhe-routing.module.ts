import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SistemaDetalhePage } from './sistema-detalhe.page';

const routes: Routes = [
  {
    path: '',
    component: SistemaDetalhePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SistemaDetalhePageRoutingModule {}
