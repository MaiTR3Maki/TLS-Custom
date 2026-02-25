import { Component, OnInit } from '@angular/core';
import { CommonModule, UpperCasePipe, CurrencyPipe } from '@angular/common'; 
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VehicleService } from '../../core/services/vehicle.service';
import { Vehicle } from '../../core/services/vehicle';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterLink, UpperCasePipe, CurrencyPipe],
  templateUrl: './details.html',
  styleUrls: ['./details.scss']
})
export class Details implements OnInit {
  car: Vehicle | undefined;
  selectedColor: string = '';
  isPurchased: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private vehicleService: VehicleService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.vehicleService.getVehicleById(id).subscribe((vehicle) => {
      this.car = vehicle;
      if (vehicle && vehicle.colors.length > 0) {
        this.selectedColor = vehicle.colors[0];
      }
    });
  }

  changeColor(color: string): void {
    this.selectedColor = color;
  }

  buyCar(): void {
    this.isPurchased = true;
  }
}