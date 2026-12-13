import { Component, computed, inject, signal } from '@angular/core';
import { VehiculoCardComponent } from '../../components/vehiculo-card/vehiculo-card.component';
import { Categoria } from '../../models/vehiculo.model';
import { VehiculosService } from '../../services/vehiculos.service';

type Orden = 'anio-asc' | 'anio-desc' | 'potencia-desc' | 'marca';

@Component({
  selector: 'cm-catalogo',
  standalone: true,
  imports: [VehiculoCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.scss',
})
export class CatalogoComponent {
  private readonly servicio = inject(VehiculosService);

  readonly cargando = this.servicio.cargando;
  readonly error = this.servicio.error;

  // ---- Estado reactivo local de los filtros (Signals) ----
  readonly texto = signal('');
  readonly categoria = signal<Categoria | ''>('');
  readonly decada = signal<number | null>(null);
  readonly potenciaMinima = signal(0);
  readonly orden = signal<Orden>('anio-asc');

  readonly categorias: Categoria[] = ['Turismo', 'Deportivo', 'Descapotable', 'Utilitario'];

  // ---- Estado derivado (computed) ----
  /** Décadas disponibles según los datos cargados. */
  readonly decadas = computed(() => {
    const unicas = new Set(this.servicio.vehiculos().map((v) => Math.floor(v.anio / 10) * 10));
    return [...unicas].sort((a, b) => a - b);
  });

  /** Catálogo filtrado y ordenado en tiempo real. */
  readonly filtrados = computed(() => {
    const texto = this.texto().trim().toLowerCase();
    const categoria = this.categoria();
    const decada = this.decada();
    const minima = this.potenciaMinima();

    const lista = this.servicio.vehiculos().filter((v) => {
      const coincideTexto =
        !texto || `${v.marca} ${v.modelo} ${v.pais} ${v.motor}`.toLowerCase().includes(texto);
      const coincideCategoria = !categoria || v.categoria === categoria;
      const coincideDecada = decada === null || Math.floor(v.anio / 10) * 10 === decada;
      return coincideTexto && coincideCategoria && coincideDecada && v.potencia >= minima;
    });

    switch (this.orden()) {
      case 'anio-desc':
        return [...lista].sort((a, b) => b.anio - a.anio);
      case 'potencia-desc':
        return [...lista].sort((a, b) => b.potencia - a.potencia);
      case 'marca':
        return [...lista].sort((a, b) => a.marca.localeCompare(b.marca, 'es'));
      default:
        return [...lista].sort((a, b) => a.anio - b.anio);
    }
  });

  readonly total = computed(() => this.servicio.vehiculos().length);

  readonly hayFiltros = computed(
    () =>
      this.texto() !== '' ||
      this.categoria() !== '' ||
      this.decada() !== null ||
      this.potenciaMinima() > 0,
  );

  readonly resumen = computed(() => {
    const n = this.filtrados().length;
    return `${n} ${n === 1 ? 'vehículo' : 'vehículos'} de ${this.total()}`;
  });

  // ---- Manejadores de eventos ----
  alCambiarTexto(evento: Event): void {
    this.texto.set((evento.target as HTMLInputElement).value);
  }

  alCambiarCategoria(evento: Event): void {
    this.categoria.set((evento.target as HTMLSelectElement).value as Categoria | '');
  }

  alCambiarDecada(evento: Event): void {
    const valor = (evento.target as HTMLSelectElement).value;
    this.decada.set(valor === '' ? null : Number(valor));
  }

  alCambiarPotencia(evento: Event): void {
    this.potenciaMinima.set(Number((evento.target as HTMLInputElement).value));
  }

  alCambiarOrden(evento: Event): void {
    this.orden.set((evento.target as HTMLSelectElement).value as Orden);
  }

  limpiarFiltros(): void {
    this.texto.set('');
    this.categoria.set('');
    this.decada.set(null);
    this.potenciaMinima.set(0);
    this.orden.set('anio-asc');
  }
}
