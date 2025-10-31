import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonHeader } from "@ionic/angular/standalone";
import { LoadingService } from 'src/app/services/loading.service';
import { SistemasService } from 'src/app/services/sistemas.service';
import { SHARED_IMPORTS } from 'src/app/shared/shared-imports';

@Component({
  selector: 'app-controle-de-horas',
  templateUrl: './controle-de-horas.page.html',
  styleUrls: ['./controle-de-horas.page.scss'],
  imports: [SHARED_IMPORTS]
})
export class ControleDeHorasPage implements OnInit {
  sistemas: any[] = [];
  idSistema!: any;
  constructor(private sistemasService: SistemasService, private route: ActivatedRoute, private loading: LoadingService) { }

  ngOnInit() {
      this.idSistema = this.route.snapshot.queryParamMap.get("id");
      this.idSistema = Number(this.idSistema);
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
    });
  }

}
