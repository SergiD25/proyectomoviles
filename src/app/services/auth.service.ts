import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  usuarios = [
    {
      email: 'admin@gmail.com',
      password: '1234'
    }
  ];

  constructor() {}

  login(email: string, password: string) {

    return this.usuarios.find(
      usuario =>
        usuario.email === email &&
        usuario.password === password
    );

  }

  register(email: string, password: string) {

    this.usuarios.push({
      email,
      password
    });

    console.log('Usuarios registrados:', this.usuarios);

  }

}