import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "src/app/services/auth.service";
import { LoadingService } from "src/app/services/loading.service";
import { SHARED_IMPORTS } from "src/app/shared/shared-imports";

@Component({
  selector: "app-alterar-senha",
  templateUrl: "./alterar-senha.page.html",
  styleUrls: ["./alterar-senha.page.scss"],
  standalone: true,
  imports: [SHARED_IMPORTS],
})
export class AlterarSenhaPage implements OnInit {
  constructor(
    private auth: AuthService,
    private formBuilder: FormBuilder,
    private loading: LoadingService
  ) {}
  username = "";
  email = "";
  password = "";
  form!: FormGroup;
  ngOnInit() {
    this.criarForm();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      senhaAtual: ["", Validators.required],
      novaSenha: ["", [Validators.required]],
    });
  }
  alterarSenha() {
    this.auth.alterarSenha(this.form.value).subscribe({
      next: (res: any) => {
        alert("Sucesso!\n" + res.message);
        this.form.reset();
      },
      error: (err: any) => {
        alert("Erro!\n" + err.error.error);
      },
    });
  }
}
