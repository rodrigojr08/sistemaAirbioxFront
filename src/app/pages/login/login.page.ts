<<<<<<< HEAD
import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { LoadingService } from "src/app/services/loading.service";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
} from "@ionic/angular/standalone";
=======
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoadingService } from 'src/app/services/loading.service';
<<<<<<< HEAD
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';
>>>>>>> 4fdbfd15 (correção dos imports)

@Component({
  selector: "app-login",
  templateUrl: "./login.page.html",
  standalone: true,
<<<<<<< HEAD
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
  ],
  styleUrls: ["./login.page.scss"],
=======
  imports: [  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton],
  styleUrls: ['./login.page.scss'],
>>>>>>> 4fdbfd15 (correção dos imports)
})
export class LoginPage implements OnInit {
  form!: FormGroup;

  constructor(
    private auth: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
    private loading: LoadingService
  ) {}

  ngOnInit() {
    this.criarForm();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      username: ["", Validators.required],
      password: ["", Validators.required],
    });
  }

<<<<<<< HEAD
  login() {
    this.loading.show("Carregando...");
    this.auth
      .login(this.form.value.username, this.form.value.password)
      .subscribe({
        next: (res: any) => {
          this.auth.setAccessToken(res.accessToken);

          localStorage.setItem("refreshToken", res.refreshToken);

          this.router.navigate(["/dashboard"]);
          this.loading.hide();
        },
        error: (err) => {
          if (err.status === 429) {
            alert("Muitas tentativas de login. Aguarde alguns segundos.");
          } else if (err.status === 0) {
            alert(
              "Erro de conexão. Verifique sua internet ou tente novamente."
            );
          } else {
            alert(err.error?.error || "Usuário ou senha incorretos.");
          }
          this.loading.hide();
        },
      });
  }
=======
login() {
  this.loading.show('Carregando...');
  this.auth.login(this.form.value.username, this.form.value.password).subscribe({
    next: (res: any) => {
      this.auth.setAccessToken(res.accessToken);

      localStorage.setItem("refreshToken", res.refreshToken);

      this.router.navigate(['/dashboard']);
      this.loading.hide();
    },
    error: (err) => {
      alert(err.error.error || 'Erro ao fazer login');
      this.loading.hide();
    },
  });
}
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
}
