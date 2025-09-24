import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from './../../../../shared/shared-imports';
import { Router } from '@angular/router';

@Component({
  selector: 'dashboard',
  templateUrl: './dashboard.page.html',
  standalone: true,
  imports: [SHARED_IMPORTS],
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {


  constructor(private router: Router) { }

  ngOnInit() {
  }

  abrir(sistema: string){
   this.router.navigate(['sistemas/' + sistema]);
  }

}
