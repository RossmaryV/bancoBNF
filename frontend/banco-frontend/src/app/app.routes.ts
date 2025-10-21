import { Routes } from '@angular/router';
import { MenuComponent } from './menu.component';
import { ClienteComponent } from './cliente.component';

export const routes: Routes = [
{ path: '', component: MenuComponent },
{ path: 'clientes', component: ClienteComponent },

];
