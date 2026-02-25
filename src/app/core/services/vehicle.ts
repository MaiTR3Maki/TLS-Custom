import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Vehicle {
  
}
export interface Vehicle {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: string;
  image: string;
  colors: string[];
  stats: {
    speed: number;
    accel: number;
    braking: number;
    traction: number;
  };
}
