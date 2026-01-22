import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MainPage } from './main.page';

const routes: Routes = [
  {
    path: '',
    component: MainPage
<<<<<<< HEAD
<<<<<<< HEAD
  },
<<<<<<< HEAD
<<<<<<< HEAD

=======
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
  }
>>>>>>> 4b910443 (acrescentando função de gerar relatorio com regras para os vigias no sistema gestão banco de horas)
=======
  },
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======


>>>>>>> 824ba258 (Finalização do sistema Mapa)
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainPageRoutingModule {}
