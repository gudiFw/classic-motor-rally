import { Component, computed, inject, signal } from '@angular/core';
import { ItinerarioService } from '../../services/itinerario.service';

@Component({
  selector: 'cm-itinerario',
  standalone: true,
  templateUrl: './itinerario.component.html',
  styleUrl: './itinerario.component.scss',
})
export class ItinerarioComponent {
  private readonly servicio = inject(ItinerarioService);

  readonly datos = this.servicio.datos;
  readonly error = this.servicio.error;

  /** Filtro del programa por tipo de actividad (Signal). */
  readonly tipoActivo = signal<string>('Todas');

  readonly tipos = computed(() => {
    const programa = this.datos()?.programa ?? [];
    return ['Todas', ...new Set(programa.map((a) => a.tipo))];
  });

  readonly programaVisible = computed(() => {
    const programa = this.datos()?.programa ?? [];
    const tipo = this.tipoActivo();
    return tipo === 'Todas' ? programa : programa.filter((a) => a.tipo === tipo);
  });

  readonly kmTotales = computed(() => (this.datos()?.etapas ?? []).reduce((suma, e) => suma + e.km, 0));

  seleccionarTipo(tipo: string): void {
    this.tipoActivo.set(tipo);
  }
}
