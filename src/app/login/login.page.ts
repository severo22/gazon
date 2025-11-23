import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton
  ]
})
export class LoginPage {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      cpfEmail: ['', Validators.required],
      senha: ['', Validators.required]
    });
  }

  handleLogin() {
    if (this.loginForm.valid) {
      const { cpfEmail, senha } = this.loginForm.value;
      console.log('Login válido:', cpfEmail, senha);
      // coloque sua lógica de login aqui

      // navegar para página produto
      this.router.navigate(['/produto']);
    } else {
      console.warn('Formulário inválido');
    }
  }
}




