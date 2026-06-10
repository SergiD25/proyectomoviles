import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-forum',
  templateUrl: './forum.page.html',
  styleUrls: ['./forum.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ForumPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  posts = [
  {
    usuario: 'Jugador123',
    titulo: '¿Cómo derrotar a Margit?',
    contenido: 'Estoy atascado en este jefe.'
  },
  {
    usuario: 'ZeldaFan',
    titulo: 'Guía de inicio',
    contenido: 'Estos son los primeros pasos.'
  }
];
}


