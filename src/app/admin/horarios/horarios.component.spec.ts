import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HorariosService {
  private baseUrl = 'http://localhost:8080/api/horarios'; // ajusta si tu endpoint es diferente

  constructor(private http: HttpClient) {}

  obtenerHorarios(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  crearHorario(horario: any): Observable<any> {
    return this.http.post(this.baseUrl, horario);
  }

  actualizarHorario(id: number, horario: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, horario);
  }

  eliminarHorario(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
