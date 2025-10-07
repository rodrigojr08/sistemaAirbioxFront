import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrosMensalPage } from './registros-mensal.page';

const routes: Routes = [
  {
    path: '',
    component: RegistrosMensalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistrosMensalPageRoutingModule {}
