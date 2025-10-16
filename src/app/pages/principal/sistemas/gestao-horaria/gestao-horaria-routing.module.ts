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
<<<<<<< HEAD
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
    loadChildren: () => import('./sistemas/registros-mensal/registros-mensal.page').then( m => m.RegistrosMensalPage)
  },
  {
    path: 'gestao-banco-horas',
<<<<<<< HEAD
<<<<<<< HEAD
    loadChildren: () => import('./sistemas/gestao-banco-horas/gestao-banco-horas.page').then( m => m.GestaoBancoHorasPage)
  },
=======
    loadChildren: () => import('./registros-mensal/registros-mensal.module').then( m => m.RegistrosMensalPageModule)
  }
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
    loadChildren: () => import('./sistemas/gestao-banco-horas/gestao-banco-horas.module').then( m => m.GestaoBancoHorasPageModule)
=======
    loadChildren: () => import('./sistemas/gestao-banco-horas/gestao-banco-horas.page').then( m => m.GestaoBancoHorasPage)
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
  },
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestaoHorariaPageRoutingModule {}
