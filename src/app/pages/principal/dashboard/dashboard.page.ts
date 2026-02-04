import { Component, OnInit } from "@angular/core";
import { SistemasService } from "../../../services/sistemas.service";
import { SHARED_IMPORTS } from "../../../shared/shared-imports";
import { Router } from "@angular/router";
import { LoadingService } from "src/app/services/loading.service";

@Component({
  selector: "dashboard",
  templateUrl: "./dashboard.page.html",
  standalone: true,
  imports: [SHARED_IMPORTS],
  styleUrls: ["./dashboard.page.scss"],
})
export class DashboardPage implements OnInit {
  sistemas: any[] = [];

  constructor(private sistemasService: SistemasService, private router: Router, private loading: LoadingService) {}

  ngOnInit() {
     this.loading.show('Carregando...');
    this.sistemasService.getSistemas().subscribe((res) => {
      this.sistemas = res;
      this.loading.hide();
    });
  }

}