import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificacionesService } from './notificaciones.component.spec';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notificaciones.component.html',
  styleUrls: ['./notificaciones.component.css']
})
export class NotificacionesComponent implements OnInit, OnDestroy {
  notificaciones: string[] = [];
  subscripcion!: Subscription;

  // En un escenario real, el ID del doctor se obtiene del login
  doctorId: number = 1;

  constructor(private notifService: NotificacionesService) {}

  ngOnInit(): void {
    this.notifService.conectar(this.doctorId);
    this.subscripcion = this.notifService.obtenerNotificaciones()
      .subscribe((mensaje) => {
        this.notificaciones.unshift(mensaje); // Agrega la más reciente al inicio
      });
  }

  ngOnDestroy(): void {
    this.notifService.desconectar();
    this.subscripcion.unsubscribe();
  }
}
