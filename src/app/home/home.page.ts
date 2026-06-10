import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    FormsModule
  ]
})
export class HomePage {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  irARegistro() {

    this.router.navigate(['/register']);

  }

  probarLogin() {

  const usuario = this.authService.login(
    this.email,
    this.password
  );

  if(usuario){

    this.router.navigate(['/forum']);

  }else{

    alert('Usuario o contraseña incorrectos');

  }

}

}