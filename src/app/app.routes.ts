import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home'; 
import { FormularioInstrumentosComponent } from './components/formulario/formulario-component';

import { InstrumentosComponent } from './components/instrumentos/instrumentos.component.';
import { NosotrosComponent } from './components/nosotros/nosotros.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'instrumentos', component: InstrumentosComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'formulario', component: FormularioInstrumentosComponent },
  { path: '**', redirectTo: '' }
];