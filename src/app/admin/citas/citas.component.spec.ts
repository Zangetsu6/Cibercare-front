import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CitasService {
  private baseUrl = 'http://localhost:8080/api/citas'; // ajusta según tu backend

  constructor(private http: HttpClient) {}

  obtenerCitas(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  crearCita(cita: any): Observable<any> {
    return this.http.post(this.baseUrl, cita);
  }

  actualizarCita(id: number, cita: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, cita);
  }

  eliminarCita(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
