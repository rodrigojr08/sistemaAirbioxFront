import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { SHARED_IMPORTS } from 'src/app/shared/shared-imports';

@Component({
  selector: 'app-resetar-senha',
  templateUrl: './resetar-senha.page.html',
  styleUrls: ['./resetar-senha.page.scss'],
  standalone: true,
  imports: [SHARED_IMPORTS],
})
export class ResetarSenhaPage implements OnInit {
  page: number = 1;
  limit: number = 12; // quantidade de registros por página
  totalPages: number = 1;
  usuarios: any;
  usuario: any
  constructor(private auth: AuthService) { }

  ngOnInit() {
    this.loadUsuarios();
  }

   loadUsuarios() {
     this.auth.buscarUsuarios(this.page, this.limit).subscribe({
        next: (res: any) => {
          this.usuarios = res.data;
          this.totalPages = res.totalPages;
        },
        error: (err) => {
          console.error("Erro ao carregar funcionários", err);
        },
      });
  }

    nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.loadUsuarios();
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadUsuarios();
    }
  }

  resetarSenhaUsuario(func: any){
    this.auth.resetarSenha(func).subscribe({
      next: (res: any) => {
        alert('Sucesso!\n' + res.message );
      },
      error: (err: any) => {
        alert('Erro!\n' + err.error.error);
      }
    });
  }

}
