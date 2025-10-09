import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GestaoBancoHorasPage } from './gestao-banco-horas.page';

const routes: Routes = [
  {
    path: '',
    component: GestaoBancoHorasPage
<<<<<<< HEAD
  },
  {
    path: 'relatorio-banco',
    loadChildren: () => import('./relatorio-banco/relatorio-banco.page').then( m => m.RelatorioBancoPage)
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoBancoHorasPageRoutingModule {}
