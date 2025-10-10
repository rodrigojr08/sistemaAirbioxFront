import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GestaoBancoHorasPage } from './gestao-banco-horas.page';

const routes: Routes = [
  {
    path: '',
    component: GestaoBancoHorasPage
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
  },
  {
    path: 'relatorio-banco',
    loadChildren: () => import('./relatorio-banco/relatorio-banco.page').then( m => m.RelatorioBancoPage)
<<<<<<< HEAD
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
>>>>>>> 08ff8477 (addd tela relatorio banco e correção do sstema de registro de banco de dados, e finlização da tela de listagem de funcionarios)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoBancoHorasPageRoutingModule {}
