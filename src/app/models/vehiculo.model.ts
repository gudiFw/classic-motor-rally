export type Categoria = 'Turismo' | 'Deportivo' | 'Descapotable' | 'Utilitario';

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: Categoria;
  potencia: number;
  cilindrada: number;
  motor: string;
  velocidadMax: number;
  pais: string;
  propietario: string;
  dorsal: number;
  descripcion: string;
  historial: string[];
  destacado: boolean;
  imagen: string;
  imagenAlt: string;
}

export interface VehiculosResponse {
  vehiculos: Vehiculo[];
}
