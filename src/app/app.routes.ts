import { Routes } from '@angular/router';
import { FormularioComponent } from './components/formulario/formulario.component';
import { ListadoComponent } from './components/listado/listado.component';

export const routes: Routes = [
  {path: '', redirectTo: 'formulario', pathMatch: 'full'},
  {path: 'formulario', component: FormularioComponent},
  {path: 'listado', component: ListadoComponent}
];
