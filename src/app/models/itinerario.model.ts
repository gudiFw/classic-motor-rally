export interface Evento {
  nombre: string;
  fecha: string;
  fechaTexto: string;
  lugar: string;
  puntoEncuentro: string;
  distanciaTotalKm: number;
  plazas: number;
}

export interface ActividadPrograma {
  hora: string;
  titulo: string;
  descripcion: string;
  lugar: string;
  tipo: string;
}

export interface Etapa {
  numero: number;
  nombre: string;
  km: number;
  tipo: string;
  salida: string;
  descripcion: string;
}

export interface Itinerario {
  evento: Evento;
  programa: ActividadPrograma[];
  etapas: Etapa[];
}
