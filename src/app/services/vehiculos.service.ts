import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Vehiculo, VehiculosResponse } from '../models/vehiculo.model';

/**
 * Servicio que carga el catálogo desde un JSON local (mock) y lo expone
 * como signals de solo lectura.
 */
@Injectable({ providedIn: 'root' })
export class VehiculosService {
  private readonly http = inject(HttpClient);

  private readonly _vehiculos = signal<Vehiculo[]>([]);
  private readonly _cargando = signal(true);
  private readonly _error = signal(false);

  readonly vehiculos = this._vehiculos.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly error = this._error.asReadonly();

  readonly destacados = computed(() => this._vehiculos().filter((v) => v.destacado));

  constructor() {
    this.http.get<VehiculosResponse>('data/vehiculos.json').subscribe({
      next: (resp) => {
        this._vehiculos.set(resp.vehiculos);
        this._cargando.set(false);
      },
      error: () => {
        this._error.set(true);
        this._cargando.set(false);
      },
    });
  }

  obtenerPorId(id: string | undefined): Vehiculo | undefined {
    return this._vehiculos().find((v) => v.id === id);
  }
}
