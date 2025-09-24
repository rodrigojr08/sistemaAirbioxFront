import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';
import { SHARED_IMPORTS } from './../../../../shared/shared-imports';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],

})
export class RegisterPage implements OnInit {
  username = '';
  email = '';
  password = '';
  form!: FormGroup;
  constructor(private auth: AuthService, private router: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.criarForm();
  }

  criarForm(){
  this.form = this.formBuilder.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  }

  register() {
    this.auth.register(this.form.value.username, this.form.value.email, this.form.value.password).subscribe({
      next: (res: any) => {
        alert('Usuario registrado com sucesso!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error.error);
      }
    });
  }

}
