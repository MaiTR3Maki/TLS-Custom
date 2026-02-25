import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Requis pour utiliser *ngFor
import { RouterOutlet } from '@angular/router';
import { VehicleService } from './core/services/vehicle.service';
import { Vehicle } from './core/services/vehicle';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  // Le tableau qui va contenir tes voitures
  vehicles: Vehicle[] = [];

  // On injecte le service ici
  constructor(private vehicleService: VehicleService) {}

  // Cette fonction s'exécute au lancement de la page
  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data) => {
        this.vehicles = data;
        console.log('Voitures chargées avec succès !', this.vehicles);
      },
      error: (err) => {
        console.error('Erreur lors du chargement du JSON', err);
      }
    });
  }
}