import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Visita {
  _id?: string;
  nombre: string;
  motivo: string;
  fecha?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class VisitasService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/visitas';

  obtenerVisitas(): Observable<Visita[]> {
    return this.http.get<Visita[]>(this.apiUrl);
  }

  registrarVisita(visita: Visita): Observable<Visita> {
    return this.http.post<Visita>(this.apiUrl, visita);
  }
}