import { Component, OnInit } from '@angular/core';
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from './../../../../shared/shared-imports';
import { SistemasService } from 'src/app/services/sistemas.service';
import { ActivatedRoute } from '@angular/router';
<<<<<<< HEAD
<<<<<<< HEAD
import { LoadingService } from 'src/app/services/loading.service';
=======
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
import { LoadingService } from 'src/app/services/loading.service';
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)

@Component({
  selector: 'app-gestao-horaria',
  templateUrl: './gestao-horaria.page.html',
  styleUrls: ['./gestao-horaria.page.scss'],
  imports: [SHARED_IMPORTS],
  standalone: true,
})
export class GestaoHorariaPage implements OnInit {
  sistemas: any[] = [];
  idSistema!: any;
<<<<<<< HEAD
<<<<<<< HEAD
  constructor(private sistemasService: SistemasService, private route: ActivatedRoute, private loading: LoadingService) { }
=======
  constructor(private sistemasService: SistemasService, private route: ActivatedRoute) { }
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
  constructor(private sistemasService: SistemasService, private route: ActivatedRoute, private loading: LoadingService) { }
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)

  ngOnInit() {
      this.idSistema = this.route.snapshot.queryParamMap.get("id");
      this.idSistema = Number(this.idSistema);
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
      this.loading.show('Carregando...')
      this.sistemasService.getSistemasFilhos(this.idSistema).subscribe({
       next: (res) => {
        this.loading.hide();
        this.sistemas = res;
      },
      error: (err) => {
        this.loading.hide();
        alert(err.error.error || 'Erro ao carregar');
      }
<<<<<<< HEAD
=======
      this.sistemasService.getSistemasFilhos(this.idSistema).subscribe((res) => {
      this.sistemas = res;
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
    });
  }

}
