import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginForm } from '../auth.model';
import { AuthService } from '../../../core/services/auth/auth-service';
import { Router } from '@angular/router';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm : FormGroup;

  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  constructor(){
    this.loginForm = this.fb.group({
      email : ['admin@admin.com' , [Validators.required, Validators.email]],
      password : ['admin1234', [Validators.required,Validators.minLength(9)]]
    });
  }

  login(){
    this.authService.login(this.loginForm.value);
    this.router.navigateByUrl('/listcar');
  }

}
