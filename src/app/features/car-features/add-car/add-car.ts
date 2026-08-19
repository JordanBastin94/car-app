import { Component, inject } from '@angular/core';
import { Car } from '../car.model';
import { CarService } from '../../../core/services/car/car-service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-car',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './add-car.html',
  styleUrl: './add-car.css',
})
export class AddCar {


  //---------------------------------------------------------------pour la version SANS form
  // car : Car = {
  //   id : 0,
  //   brand : "",
  //   model : "",
  //   color:"",
  //   power :0,
  //   imageUrl:""
  // }


  //---------------------------------------------------------------pour la version AVEC form
  formUser : FormGroup;
  private formBuilder = inject(FormBuilder);

  constructor(){
    this.formUser = this.formBuilder.group({
      brand : ['',[Validators.required]], //validators.required pour indiquer que c'est un champs requis
      model : ['',[Validators.required]],
      color : ['',[]],
      power : ['',[]],
      image : ['',[]],
    });
  }


  carService = inject(CarService);
  router = inject(Router);

  addCar(){

    //------------------------------------------------AVEC form
    if(this.formUser.valid){
      // const newCar : Car = {
      //   id : this.carService.lastId(),
      //   brand : this.formUser.value['brand'],
      //   model : this.formUser.value['model'],//première façon de récupérer les données du form
      //   color : this.formUser.get('color')?.value, // deuxième façon de récupérer les données
      //   power : this.formUser.get('power')?.value,
      //   imageUrl : this.formUser.value['image']
      // }

      // this.carService.addCar(newCar);
      this.carService.addCar(this.formUser.value)
      this.router.navigateByUrl('/listcar')
    }
    else{
      console.log('erreur');
    }

    //--------------------------------------------------version sans form
    //this.carService.addCar(this.car);
    //this.router.navigateByUrl('/listcar')
  }

}
