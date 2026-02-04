import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GestaoBancoHorasPage } from './gestao-banco-horas.page';

const routes: Routes = [
  {
    path: '',
    component: GestaoBancoHorasPage
  },
  {
    path: 'relatorio-banco',
    loadChildren: () => import('./relatorio-banco/relatorio-banco.page').then( m => m.RelatorioBancoPage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoBancoHorasPageRoutingModule {}
