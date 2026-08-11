import { Component, inject } from '@angular/core';
import {Router} from '@angular/router';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private router = inject(Router)
  userTest = "gomeznicolas@example.com";
  password = "123456";

  form = this.fb.group({
    user: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  })
  loginForm(){
    if (this.form.valid){
      console.log('Form submitted', this.form.value);
      this.router.navigate(['/home']);
    }
  }

  forgotPassword(){
    console.log('Forgotten password');
    this.router.navigate(['/forgot-password']);
  }

  register(){
    console.log("Register");
    this.router.navigate(['/register']);
  }
}
