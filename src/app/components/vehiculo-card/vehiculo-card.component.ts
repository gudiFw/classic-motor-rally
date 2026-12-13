import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo.model';

@Component({
  selector: 'cm-vehiculo-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './vehiculo-card.component.html',
  styleUrl: './vehiculo-card.component.scss',
})
export class VehiculoCardComponent {
  readonly vehiculo = input.required<Vehiculo>();
}
