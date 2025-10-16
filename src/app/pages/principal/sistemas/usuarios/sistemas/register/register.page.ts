import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../../services/auth.service';
import { SHARED_IMPORTS } from '../../../../../../shared/shared-imports';
import { LoadingService } from 'src/app/services/loading.service';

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
  constructor(private auth: AuthService, private router: Router, private formBuilder: FormBuilder, private loading: LoadingService) { }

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
    this.loading.show('Carregando...');
    this.auth.register(this.form.value.username, this.form.value.email, this.form.value.password).subscribe({
      next: (res: any) => {
        this.loading.hide()
        alert('Sucesso!\n' + res.sucesso );
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading.hide();
        alert(err.error.error);
      }
    });
  }

}
