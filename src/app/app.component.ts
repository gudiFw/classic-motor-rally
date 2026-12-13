import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface EnlaceMenu {
  ruta: string;
  texto: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly menuAbierto = signal(false);
  readonly anioActual = new Date().getFullYear();

  readonly enlaces: EnlaceMenu[] = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/catalogo', texto: 'Catálogo' },
    { ruta: '/itinerario', texto: 'Itinerario' },
    { ruta: '/inscripcion', texto: 'Inscripción' },
    { ruta: '/guia-estilo', texto: 'Guía de estilo' },
  ];

  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
