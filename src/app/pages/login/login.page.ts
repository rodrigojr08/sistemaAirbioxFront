import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule],
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  form!: FormGroup;

  constructor(
    private auth: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit() {
    this.criarForm();
  }

  criarForm() {
    this.form = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  login() {
    this.auth.login(this.form.value.username, this.form.value.password).subscribe({
      next: (res: any) => {
        this.auth.setAccessToken(res.accessToken);
        // Redirecionar
        this.router.navigate(['/dashboard']);
        // ou melhor para apps mobile:
        // this.navCtrl.navigateRoot('/menu');
      },
      error: (err) => {
        alert(err.error.error || 'Erro ao fazer login');
      },
    });
  }
}
