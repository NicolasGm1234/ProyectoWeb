// forgot-password.ts
import { Component, inject } from '@angular/core';
import {Router} from '@angular/router';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
  private fb = inject(FormBuilder);
  private router = inject(Router)

  form = this.fb.group({
    user: ['', [Validators.required, Validators.email]],
  })

  forgotForm(){
    if (this.form.valid){
      console.log('Form submitted', this.form.value);
      this.router.navigate(['/login']);
    }
  }

  volver(){
    console.log("Volver");
    this.router.navigate(['/login']);
  }
}
