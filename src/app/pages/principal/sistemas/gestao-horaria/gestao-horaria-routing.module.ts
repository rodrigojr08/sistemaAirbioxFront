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
    loadChildren: () => import('./sistemas/registros-mensal/registros-mensal.page').then( m => m.RegistrosMensalPage)
  },
  {
    path: 'gestao-banco-horas',
    loadChildren: () => import('./sistemas/gestao-banco-horas/gestao-banco-horas.module').then( m => m.GestaoBancoHorasPageModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoHorariaPageRoutingModule {}
