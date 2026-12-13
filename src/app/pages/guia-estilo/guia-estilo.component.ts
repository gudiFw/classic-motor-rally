import { Component, afterNextRender, signal } from '@angular/core';

interface Token {
  nombre: string;
  variable: string;
}

@Component({
  selector: 'cm-guia-estilo',
  standalone: true,
  templateUrl: './guia-estilo.component.html',
  styleUrl: './guia-estilo.component.scss',
})
export class GuiaEstiloComponent {
  readonly colores: Token[] = [
    'cuero', 'cuero-oscuro', 'cuero-claro', 'crema', 'papel', 'carbon',
    'verde-carreras', 'verde-carreras-claro', 'burdeos', 'burdeos-claro',
    'cromo', 'cromo-oscuro', 'laton', 'laton-claro', 'exito', 'peligro', 'info',
  ].map((n) => ({ nombre: n, variable: `--cm-color-${n}` }));

  readonly espaciados: Token[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => ({
    nombre: `space-${n}`,
    variable: `--cm-space-${n}`,
  }));

  readonly tamanos: Token[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'].map((n) => ({
    nombre: `fs-${n}`,
    variable: `--cm-fs-${n}`,
  }));

  readonly puntos: Token[] = [
    { nombre: 'Móvil', variable: '--cm-bp-mobile' },
    { nombre: 'Tablet', variable: '--cm-bp-tablet' },
    { nombre: 'Escritorio', variable: '--cm-bp-desktop' },
  ];

  readonly estados = [
    { etiqueta: 'Reposo', clase: '' },
    { etiqueta: 'Hover', clase: 'btn--is-hover' },
    { etiqueta: 'Focus', clase: 'btn--is-focus' },
    { etiqueta: 'Active', clase: 'btn--is-active' },
  ];

  readonly variantes = ['primary', 'secondary', 'accent'];

  /** Valores reales leídos en vivo de las variables CSS generadas desde _variables.scss. */
  readonly valores = signal<Record<string, string>>({});

  constructor() {
    afterNextRender(() => {
      const estilos = getComputedStyle(document.documentElement);
      const leidos: Record<string, string> = {};
      const todos = [...this.colores, ...this.espaciados, ...this.tamanos, ...this.puntos];
      for (const t of todos) {
        leidos[t.variable] = estilos.getPropertyValue(t.variable).trim();
      }
      this.valores.set(leidos);
    });
  }

  valor(variable: string): string {
    return this.valores()[variable] ?? '';
  }
}
