import { Injectable } from '@angular/core';
import { Client, over } from 'stompjs';
import SockJS from 'sockjs-client';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {
  private stompClient!: Client;
  private notificaciones$: Subject<string> = new Subject<string>();
  private conectado = false;

  conectar(doctorId: number): void {
    if (this.conectado) return;

    const socket = new SockJS('http://localhost:8080/ws'); // endpoint del backend
    this.stompClient = over(socket);

    this.stompClient.connect({}, () => {
      this.conectado = true;

      // Se suscribe al canal específico del doctor
      this.stompClient.subscribe(`/topic/notificaciones/${doctorId}`, (mensaje) => {
        const contenido = JSON.parse(mensaje.body);
        this.notificaciones$.next(contenido.mensaje || 'Nueva notificación');
      });
    });
  }

  obtenerNotificaciones() {
    return this.notificaciones$.asObservable();
  }

  desconectar() {
    if (this.stompClient && this.conectado) {
      this.stompClient.disconnect(() => {
        this.conectado = false;
        console.log('Desconectado del socket');
      });
    }
  }
}
