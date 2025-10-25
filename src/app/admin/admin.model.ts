import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminRoutingModule } from './admin-routing.spec';

@NgModule({
  imports: [
    CommonModule,       // Para *ngIf, *ngFor
    RouterModule,       // Para routerLink y router-outlet
    AdminRoutingModule,
    AdminComponent      // ✅ Importar el componente standalone
  ]
})
export class AdminModule {}
