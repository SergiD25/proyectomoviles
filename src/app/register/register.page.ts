import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';


import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule
  ]
})
export class RegisterPage implements OnInit {

  username = '';
email = '';
password = '';
confirmPassword = '';
  constructor(
    private authService: AuthService,
  private router: Router
  ) {}

  ngOnInit() {}

  registrar() {

  if(this.password !== this.confirmPassword){

    alert('Las contraseñas no coinciden');

    return;

  }

  this.authService.register(
    this.email,
    this.password
  );

  alert('Usuario registrado');

  this.router.navigate(['/']);

}

volverLogin() {

  this.router.navigate(['/']);

}

}