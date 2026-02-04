import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UsuariosPage } from './usuarios.page';

const routes: Routes = [
  {
    path: '',
    component: UsuariosPage
  },
  {
    path: 'resetar-senha',
    loadChildren: () => import('./sistemas/resetar-senha/resetar-senha.page').then( m => m.ResetarSenhaPage)
  },
  {
    path: 'alterar-senha',
    loadChildren: () => import('./sistemas/alterar-senha/alterar-senha.page').then( m => m.AlterarSenhaPage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsuariosPageRoutingModule {}
