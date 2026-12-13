import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

/** Valida un DNI (8 números + letra) o NIE (X/Y/Z + 7 números + letra) comprobando la letra. */
export const dniNieValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = String(control.value ?? '').trim().toUpperCase();
  if (!valor) return null; // de la obligatoriedad se ocupa Validators.required

  const formato = /^([XYZ]|\d)\d{7}[A-Z]$/;
  if (!formato.test(valor)) return { dniNie: true };

  const prefijo = { X: '0', Y: '1', Z: '2' } as Record<string, string>;
  const numero = Number(valor.replace(/^[XYZ]/, (l) => prefijo[l]).slice(0, -1));
  const letra = LETRAS_DNI[numero % 23];
  return valor.endsWith(letra) ? null : { dniNie: true };
};

/** Teléfono español de 9 dígitos que empieza por 6, 7, 8 o 9 (admite espacios). */
export const telefonoValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = String(control.value ?? '').replace(/\s/g, '');
  if (!valor) return null;
  return /^[6789]\d{8}$/.test(valor) ? null : { telefono: true };
};

/** Matrícula española: actual (0000BBB), provincial (M1234AB) o antigua (M-123456). */
export const matriculaValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = String(control.value ?? '').replace(/[\s-]/g, '').toUpperCase();
  if (!valor) return null;
  const actual = /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/;
  const provincial = /^[A-Z]{1,2}\d{4}[A-Z]{1,2}$/;
  const antigua = /^[A-Z]{1,2}\d{5,6}$/;
  return actual.test(valor) || provincial.test(valor) || antigua.test(valor)
    ? null
    : { matricula: true };
};

/** La persona debe tener al menos `edad` años a fecha de hoy. */
export function edadMinimaValidator(edad: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value as string;
    if (!valor) return null;
    const nacimiento = new Date(valor);
    if (Number.isNaN(nacimiento.getTime())) return { fechaInvalida: true };
    const limite = new Date();
    limite.setFullYear(limite.getFullYear() - edad);
    return nacimiento <= limite ? null : { edadMinima: { requerida: edad } };
  };
}
