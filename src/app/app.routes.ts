import { Routes } from '@angular/router';
import { Home } from './features/home/home/home';
import { AddCar } from './features/car-features/add-car/add-car';
import { ListCar } from './features/car-features/list-car/list-car';
import { DetailsCar } from './features/car-features/details-car/details-car';
import { UpdateCar } from './features/car-features/update-car/update-car';
import { Login } from './features/auth-features/login/login';
import { canActivateGuard } from './core/guards/canActivate/can-activate-guard';
import { canDeactivateGuard } from './core/guards/canDeactivate/can-deactivate-guard';

export const routes: Routes = [
    {
        path:'',
        component : Home
    },
    {
        path:'addcar',
        component:AddCar,
        canActivate : [canActivateGuard],
        canDeactivate : [canDeactivateGuard]
    },
    {
        path:'listcar',
        component:ListCar
    },
    
    //route avec passage de id par l'url
    {
        path:'details-car/:id',
        component:DetailsCar
    },
    {
        path:'update-car/:id',
        component:UpdateCar,
        canActivate : [canActivateGuard],
        canDeactivate : [canDeactivateGuard]
    },
    { 
        path : 'login' , 
        component : Login
    }

];
