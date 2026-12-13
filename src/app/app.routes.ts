import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Inicio · Classic Motor Rally',
    loadComponent: () => import('./pages/inicio/inicio.component').then((m) => m.InicioComponent),
  },
  {
    path: 'catalogo',
    title: 'Catálogo de vehículos · Classic Motor Rally',
    loadComponent: () => import('./pages/catalogo/catalogo.component').then((m) => m.CatalogoComponent),
  },
  {
    path: 'catalogo/:id',
    title: 'Ficha técnica · Classic Motor Rally',
    loadComponent: () =>
      import('./pages/vehiculo-detalle/vehiculo-detalle.component').then((m) => m.VehiculoDetalleComponent),
  },
  {
    path: 'itinerario',
    title: 'Itinerario y programa · Classic Motor Rally',
    loadComponent: () => import('./pages/itinerario/itinerario.component').then((m) => m.ItinerarioComponent),
  },
  {
    path: 'inscripcion',
    title: 'Inscripción · Classic Motor Rally',
    loadComponent: () => import('./pages/inscripcion/inscripcion.component').then((m) => m.InscripcionComponent),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo · Classic Motor Rally',
    loadComponent: () => import('./pages/guia-estilo/guia-estilo.component').then((m) => m.GuiaEstiloComponent),
  },
  { path: '**', redirectTo: '' },
];
