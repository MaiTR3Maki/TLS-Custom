import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; // <--- NOUVEL IMPORT
import { Vehicle } from './vehicle';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private dataUrl = 'assets/data/vehicles.json';

  constructor(private http: HttpClient) {}

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.dataUrl);
  }

  // <--- NOUVELLE FONCTION : Cherche une voiture spécifique selon son ID
  getVehicleById(id: number): Observable<Vehicle | undefined> {
    return this.getVehicles().pipe(
      map(vehicles => vehicles.find(v => v.id === id))
    );
  }
}