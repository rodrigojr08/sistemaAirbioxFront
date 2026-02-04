import { Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loading?: HTMLIonLoadingElement;

  constructor(private loadingCtrl: LoadingController) {}

  async show(message = 'Carregando...') {
    this.loading = await this.loadingCtrl.create({ message });
    await this.loading.present();
  }

  async hide() {
    if (this.loading) {
      await this.loading.dismiss();
      this.loading = undefined;
    }
  }
}