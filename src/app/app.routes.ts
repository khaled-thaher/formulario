import { Routes } from '@angular/router';
import { FormularioComponent } from './pages/formulario/formulario.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: '/registro' },
    { path: 'registro', component: FormularioComponent },
    { path: '**', redirectTo: '/registro' }
];
