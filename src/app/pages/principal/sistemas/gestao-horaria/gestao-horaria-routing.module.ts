import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GestaoHorariaPage } from './gestao-horaria.page';

const routes: Routes = [
  {
    path: '',
    component: GestaoHorariaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoHorariaPageRoutingModule {}
