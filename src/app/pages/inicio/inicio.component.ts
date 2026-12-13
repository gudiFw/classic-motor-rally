import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculoCardComponent } from '../../components/vehiculo-card/vehiculo-card.component';
import { VehiculosService } from '../../services/vehiculos.service';

@Component({
  selector: 'cm-inicio',
  standalone: true,
  imports: [RouterLink, VehiculoCardComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss',
})
export class InicioComponent {
  private readonly servicio = inject(VehiculosService);

  readonly cargando = this.servicio.cargando;
  readonly error = this.servicio.error;
  readonly destacados = computed(() => this.servicio.destacados().slice(0, 4));

  private readonly fechaEvento = new Date('2027-05-22T10:30:00');

  /** Días que faltan para el evento (nunca negativo). */
  readonly diasRestantes = computed(() => {
    const ms = this.fechaEvento.getTime() - Date.now();
    return Math.max(0, Math.ceil(ms / 86_400_000));
  });

  readonly datosClave = [
    { etiqueta: 'Fecha', valor: '22 mayo 2027' },
    { etiqueta: 'Lugar', valor: 'Aranjuez' },
    { etiqueta: 'Recorrido', valor: '≈ 124 km' },
    { etiqueta: 'Plazas', valor: '60 vehículos' },
  ];
}
