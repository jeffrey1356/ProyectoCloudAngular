import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Mascota } from '../models/mascota.model';
import { MascotaResponse } from '../models/response.model';
import { Injectable } from '@angular/core';

const DOMINIO = 'http://3.141.106.142:9800';

@Injectable({
  providedIn: 'root'
})
export class BackendService {

  constructor(private http: HttpClient) { }

  grabarMascota(mascota: Mascota) {
    console.log(`Ingreso al metodo de backend`, mascota.nombre);
    let headers = this.getHeaders();
    console.log(`Obtiene el header`);
    return this.http.post<MascotaResponse>(`/mascota`, mascota, { headers });
  }

  obtenerMascota() {
    let headers = this.getHeaders();
    return this.http.get<MascotaResponse>(`/mascota`, { headers });
  }

  borrarMascota(id: number) {
    let headers = this.getHeaders();
    return this.http.delete<MascotaResponse>(`${DOMINIO}/mascota/${id}`, { headers });
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'http://3.141.106.142:9800' });
  }
}
