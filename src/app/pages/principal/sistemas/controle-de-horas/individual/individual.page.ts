import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from 'src/app/shared/shared-imports';

@Component({
  selector: 'app-individual',
  templateUrl: './individual.page.html',
  styleUrls: ['./individual.page.scss'],
  imports: [SHARED_IMPORTS]
})
export class IndividualPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
