import { Component, OnInit } from "@angular/core";
import { SistemasService } from "../../../services/sistemas.service";
import { SHARED_IMPORTS } from "../../../shared/shared-imports";
import { Router } from "@angular/router";

@Component({
  selector: "dashboard",
  templateUrl: "./dashboard.page.html",
  standalone: true,
  imports: [SHARED_IMPORTS],
  styleUrls: ["./dashboard.page.scss"],
})
export class DashboardPage implements OnInit {
  sistemas: any[] = [];

  constructor(private sistemasService: SistemasService, private router: Router) {}

  ngOnInit() {
    debugger;
    this.sistemasService.getSistemas().subscribe((res) => {
      debugger;
      this.sistemas = res;
    });
  }

  abrirSistema(sistema: any) {
    debugger;
  this.router.navigate([`/sistemas/${sistema.id}`]);
}
}