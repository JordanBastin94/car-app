import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Car } from '../car.model';
import { CarService } from '../../../core/services/car/car-service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-car',
  imports: [ReactiveFormsModule],
  templateUrl: './update-car.html',
  styleUrl: './update-car.css',
})
export class UpdateCar{

  formUpdate : FormGroup;

  formBuilder = inject(FormBuilder);
  activatedRoute = inject(ActivatedRoute);
  carService = inject(CarService);
  router = inject(Router)

    constructor(){
      const idFromUrl = +this.activatedRoute.snapshot.params['id'];
      const car = this.carService.getCarById(idFromUrl) ?? null;

      this.formUpdate = this.formBuilder.group({
        id:[car?.id],
        brand: [car?.brand],
        model:[car?.model],
        color:[car?.color],
        power:[car?.power],
        image:[car?.imageUrl]
      });
    }

  updateCar(){
    const newCar : Car = {
      id : this.formUpdate.value['id'],
      brand : this.formUpdate.value['brand'],
      model : this.formUpdate.value['model'],//première façon de récupérer les données du form
      color : this.formUpdate.get('color')?.value, // deuxième façon de récupérer les données
      power : this.formUpdate.get('power')?.value,
      imageUrl : this.formUpdate.value['image']
    }

    this.carService.updateCar(newCar);
    this.router.navigateByUrl('/listcar')
  }
}
