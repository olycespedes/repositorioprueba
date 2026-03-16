import { Routes } from '@angular/router';

import { About } from './pages/about/about';
import { Inicio } from './pages/inicio/inicio';
import { Catalogo } from './pages/catalogo/catalogo';

export const routes: Routes = [
      { path: 'inicio', component: Inicio },  
  { path: 'acercade', component: About }, 
  { path: 'catalogo', component: Catalogo }, 
  { path: '**', component: Inicio }, 
  { path: '', redirectTo: '/inicio', pathMatch: 'full' }
];
