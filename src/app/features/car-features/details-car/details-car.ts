import { Component, inject, OnInit, signal } from '@angular/core';
import { Car } from '../car.model';
import { ActivatedRoute } from '@angular/router';
import { CarService } from '../../../core/services/car/car-service';

@Component({
  selector: 'app-details-car',
  imports: [],
  templateUrl: './details-car.html',
  styleUrl: './details-car.css',
})
export class DetailsCar implements OnInit{

  //permet de récupérer une information au travers de la route
  activatedRoute = inject(ActivatedRoute);

  //pour appeler les méthodes de notre service
  carService = inject(CarService)

  car : Car | null = {
    id : 0,
    brand : "",
    model : "",
    color : "",
    power : 0,
    imageUrl : ""
  }
  
  ngOnInit(): void {
    //convertir en number car on récupère sous format string
    const idFromUrl = +this.activatedRoute.snapshot.params['id'];

    this.car = this.carService.getCarById(idFromUrl) ?? null;
  }
}
