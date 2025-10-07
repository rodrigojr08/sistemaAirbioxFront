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
    loadChildren: () => import('./registros-mensal/registros-mensal.module').then( m => m.RegistrosMensalPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoHorariaPageRoutingModule {}
