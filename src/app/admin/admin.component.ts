import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { DoctoresComponent } from './doctores/doctores.component';
import { PacientesComponent } from './pacientes/pacientes.component';
import { HorariosComponent } from './horarios/horarios.component';
import { CitasComponent } from './citas/citas.component';
import { NotificacionesComponent } from './notificaciones/notificaciones.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    UsuariosComponent,
    DoctoresComponent,
    PacientesComponent,
    HorariosComponent,
    CitasComponent,
    NotificacionesComponent
  ],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {
  titulo = 'Panel de Administrador';
}
