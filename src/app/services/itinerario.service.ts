import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Itinerario } from '../models/itinerario.model';

/** Carga el programa y las etapas desde el JSON local. */
@Injectable({ providedIn: 'root' })
export class ItinerarioService {
  private readonly http = inject(HttpClient);

  private readonly _datos = signal<Itinerario | null>(null);
  private readonly _error = signal(false);

  readonly datos = this._datos.asReadonly();
  readonly error = this._error.asReadonly();

  constructor() {
    this.http.get<Itinerario>('data/itinerario.json').subscribe({
      next: (d) => this._datos.set(d),
      error: () => this._error.set(true),
    });
  }
}
