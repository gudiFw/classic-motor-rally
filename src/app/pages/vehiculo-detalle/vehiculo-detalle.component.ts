import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';

@Component({
  selector: 'cm-vehiculo-detalle',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './vehiculo-detalle.component.html',
  styleUrl: './vehiculo-detalle.component.scss',
})
export class VehiculoDetalleComponent {
  private readonly servicio = inject(VehiculosService);

  /** Parámetro :id de la ruta (enlazado con withComponentInputBinding). */
  readonly id = input<string>();

  readonly cargando = this.servicio.cargando;
  readonly vehiculo = computed(() => this.servicio.obtenerPorId(this.id()));
}
