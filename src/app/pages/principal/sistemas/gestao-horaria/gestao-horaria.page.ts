import { Component, OnInit } from '@angular/core';
import { IonHeader } from "@ionic/angular/standalone";
import { SHARED_IMPORTS } from './../../../../shared/shared-imports';
import { SistemasService } from 'src/app/services/sistemas.service';
import { ActivatedRoute } from '@angular/router';
import { LoadingService } from 'src/app/services/loading.service';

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
