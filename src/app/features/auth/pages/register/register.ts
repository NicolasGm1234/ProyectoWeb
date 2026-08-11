// register.ts
import { Component, inject } from '@angular/core';
import {Router} from '@angular/router';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private fb = inject(FormBuilder);
  private router = inject(Router)

  form = this.fb.group({
    user: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required],
  })

  registerForm(){
    if (this.form.valid){
      console.log('Register submitted', this.form.value);
      this.router.navigate(['/login']);
    }
  }

  volver(){
    console.log("Volver");
    this.router.navigate(['/login']);
  }
}
