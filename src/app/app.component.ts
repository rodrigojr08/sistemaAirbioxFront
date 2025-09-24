import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  template: `<router-outlet></router-outlet>`,
  standalone: true, // importante
  imports: [IonicModule] //
})
export class AppComponent {
  constructor() {}
}
