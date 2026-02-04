import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RelatorioBancoPage } from './relatorio-banco.page';

const routes: Routes = [
  {
    path: '',
    component: RelatorioBancoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RelatorioBancoPageRoutingModule {}
