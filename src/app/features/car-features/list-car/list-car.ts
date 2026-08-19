import { Component, inject, OnInit, signal } from '@angular/core';
import { CarService } from '../../../core/services/car/car-service';
import { Car } from '../car.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth-service';

@Component({
  selector: 'app-list-car',
  imports: [FormsModule],
  templateUrl: './list-car.html',
  styleUrl: './list-car.css',
})
export class ListCar implements OnInit{

  //injection du service
  carService = inject(CarService);
  authService = inject(AuthService);
  router = inject(Router);

  brandToSearch="";
  modelToSearch="";

  isConnected = this.authService.isLogged;


  //création de la liste 
  carslist = signal<Car[]>([]);

   ngOnInit(): void {
    //this.carsListOriginal = this.carService.getAllCars()
    this.carslist = this.carService.getAllCars()
  }

  removeCar(id : number){
    this.carService.deleteCar(id);
  }

  search(){
    this.carService.search(this.brandToSearch, this.modelToSearch);
  }

  navigateToDetails(id: number) {
    this.router.navigate(["/details-car",id]); 
  }

    navigateToUpdate(id: number) {
    this.router.navigate(["/update-car",id]); 
  }
}
