import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RelatorioBancoVigiaPage } from './relatorio-banco-vigia.page';

const routes: Routes = [
  {
    path: '',
    component: RelatorioBancoVigiaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RelatorioBancoVigiaPageRoutingModule {}
