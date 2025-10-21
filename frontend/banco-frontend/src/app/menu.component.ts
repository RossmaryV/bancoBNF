import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="menu">
      <h2>Banco BNF</h2>
      <ul>
        <li><a routerLink="/clientes">Clientes</a></li>
        <li><a routerLink="/cuentas">Cuentas</a></li>
        <li><a routerLink="/transferencias">Transferencias</a></li>
      </ul>
    </nav>
  `
})
export class MenuComponent {}

