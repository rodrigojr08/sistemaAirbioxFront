import { Component, OnInit } from "@angular/core";
import { SistemasService } from "../../../services/sistemas.service";
import { SHARED_IMPORTS } from "../../../shared/shared-imports";
import { Router } from "@angular/router";
<<<<<<< HEAD
<<<<<<< HEAD
import { LoadingService } from "src/app/services/loading.service";
=======
>>>>>>> 24579fb1 (alterações porem com erros)
=======
import { LoadingService } from "src/app/services/loading.service";
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)

@Component({
  selector: "dashboard",
  templateUrl: "./dashboard.page.html",
  standalone: true,
  imports: [SHARED_IMPORTS],
  styleUrls: ["./dashboard.page.scss"],
})
export class DashboardPage implements OnInit {
  sistemas: any[] = [];

<<<<<<< HEAD
<<<<<<< HEAD
  constructor(private sistemasService: SistemasService, private router: Router, private loading: LoadingService) {}

  ngOnInit() {
     this.loading.show('Carregando...');
    this.sistemasService.getSistemas().subscribe((res) => {
      this.sistemas = res;
      this.loading.hide();
    });
  }

=======
  constructor(private sistemasService: SistemasService, private router: Router) {}
=======
  constructor(private sistemasService: SistemasService, private router: Router, private loading: LoadingService) {}
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)

  ngOnInit() {
     this.loading.show('Carregando...');
    this.sistemasService.getSistemas().subscribe((res) => {
      this.sistemas = res;
      this.loading.hide();
    });
  }

<<<<<<< HEAD
  abrirSistema(sistema: any) {
    debugger;
  this.router.navigate([`/sistemas/${sistema.id}`]);
}
>>>>>>> 24579fb1 (alterações porem com erros)
=======
>>>>>>> 9db4f3cb (adição do primeiro sistema)
}