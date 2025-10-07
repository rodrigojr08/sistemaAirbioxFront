import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GestaoHorariaPage } from './gestao-horaria.page';

const routes: Routes = [
  {
    path: '',
    component: GestaoHorariaPage
  },
  {
    path: 'registros-mensal',
<<<<<<< HEAD
    loadChildren: () => import('./sistemas/registros-mensal/registros-mensal.page').then( m => m.RegistrosMensalPage)
  },
  {
    path: 'gestao-banco-horas',
    loadChildren: () => import('./sistemas/gestao-banco-horas/gestao-banco-horas.page').then( m => m.GestaoBancoHorasPage)
  },
=======
    loadChildren: () => import('./registros-mensal/registros-mensal.module').then( m => m.RegistrosMensalPageModule)
  }
>>>>>>> 9db4f3cb (adição do primeiro sistema)
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoHorariaPageRoutingModule {}
