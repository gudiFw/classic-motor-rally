import { Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  dniNieValidator,
  edadMinimaValidator,
  matriculaValidator,
  telefonoValidator,
} from '../../validators/inscripcion.validators';

interface Confirmacion {
  referencia: string;
  piloto: string;
  email: string;
  vehiculo: string;
  matricula: string;
  categoria: string;
  acompanante: string;
}

@Component({
  selector: 'cm-inscripcion',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inscripcion.component.html',
  styleUrl: './inscripcion.component.scss',
})
export class InscripcionComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly categorias = ['Turismo', 'Deportivo', 'Descapotable', 'Utilitario'];
  readonly anioMaximo = 1996;

  readonly intentado = signal(false);
  readonly confirmacion = signal<Confirmacion | null>(null);

  readonly form = this.fb.group({
    // Piloto
    nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
    apellidos: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    documento: ['', [Validators.required, dniNieValidator]],
    nacimiento: ['', [Validators.required, edadMinimaValidator(18)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, telefonoValidator]],
    // Vehículo
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required]],
    anio: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(1900),
      Validators.max(this.anioMaximo),
    ]),
    matricula: ['', [Validators.required, matriculaValidator]],
    categoria: ['', [Validators.required]],
    // Acompañante
    conAcompanante: [false],
    acompanante: [''],
    // Condiciones
    condiciones: [false, [Validators.requiredTrue]],
  });

  constructor() {
    // El nombre del acompañante es obligatorio solo si se marca la casilla.
    this.form.controls.conAcompanante.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((activo) => {
        const control = this.form.controls.acompanante;
        if (activo) {
          control.setValidators([Validators.required, Validators.minLength(3)]);
        } else {
          control.clearValidators();
          control.setValue('');
        }
        control.updateValueAndValidity();
      });
  }

  /** Un campo se muestra como inválido tras tocarlo o tras intentar enviar. */
  invalido(control: AbstractControl): boolean {
    return control.invalid && (control.touched || this.intentado());
  }

  mensaje(control: AbstractControl): string {
    const e = control.errors;
    if (!e) return '';
    if (e['required'] || e['requiredTrue']) return 'Este campo es obligatorio.';
    if (e['minlength']) return `Escribe al menos ${e['minlength'].requiredLength} caracteres.`;
    if (e['maxlength']) return `No puede superar los ${e['maxlength'].requiredLength} caracteres.`;
    if (e['email']) return 'Introduce un correo electrónico válido (ejemplo@dominio.es).';
    if (e['dniNie']) return 'DNI/NIE no válido: revisa los números y la letra.';
    if (e['telefono']) return 'Introduce un teléfono español de 9 dígitos.';
    if (e['matricula']) return 'Matrícula no válida (ejemplos: M1234AB, 1234BCD, M-123456).';
    if (e['edadMinima']) return `Debes tener al menos ${e['edadMinima'].requerida} años.`;
    if (e['fechaInvalida']) return 'La fecha no es válida.';
    if (e['min']) return `El valor mínimo es ${e['min'].min}.`;
    if (e['max']) return `Solo se admiten vehículos de ${e['max'].max} o anteriores.`;
    return 'El valor introducido no es válido.';
  }

  enviar(): void {
    this.intentado.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const primero = this.host.nativeElement.querySelector<HTMLElement>(
        'input.ng-invalid, select.ng-invalid',
      );
      primero?.focus();
      return;
    }

    const v = this.form.getRawValue();
    this.confirmacion.set({
      referencia: `CM-2027-${String(Math.floor(1000 + Math.random() * 9000))}`,
      piloto: `${v.nombre} ${v.apellidos}`,
      email: v.email,
      vehiculo: `${v.marca} ${v.modelo} (${v.anio})`,
      matricula: v.matricula.replace(/[\s-]/g, '').toUpperCase(),
      categoria: v.categoria,
      acompanante: v.conAcompanante ? v.acompanante : 'Sin acompañante',
    });
  }

  nuevaInscripcion(): void {
    this.form.reset();
    this.intentado.set(false);
    this.confirmacion.set(null);
  }
}
