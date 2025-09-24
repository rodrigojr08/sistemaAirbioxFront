import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from './../../../../shared/shared-imports';


@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  standalone: true,
  imports: [SHARED_IMPORTS],
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
