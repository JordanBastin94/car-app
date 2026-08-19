import { Service, signal } from '@angular/core';
import { Car } from '../../../features/car-features/car.model';

@Service()
export class CarService {

    listeVoitures = signal<Car[]>([
        {
            id: 1,
            brand: "Toyota",
            model: "Supra MK4",
            color: "Noir",
            power: 330,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Toyota%20Supra%20A80%20Black%20%287%29.jpg"
        },
        {
            id: 2,
            brand: "Nissan",
            model: "Skyline GT-R R34",
            color: "Bleu",
            power: 280,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Nissan%20Skyline%20R34.jpg"
        },
        {
            id: 3,
            brand: "Mazda",
            model: "RX-7 FD",
            color: "Rouge",
            power: 280,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mazda-RX-7-FD.jpg"
        },
        {
            id: 4,
            brand: "Honda",
            model: "NSX",
            color: "Rouge",
            power: 280,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Honda%20NSX.jpg"
        },
        {
            id: 5,
            brand: "Mitsubishi",
            model: "Lancer Evolution IX",
            color: "Jaune",
            power: 291,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Lancer%20Evo%20IX.jpg"
        },
        {
            id: 6,
            brand: "Subaru",
            model: "Impreza WRX STI",
            color: "Blanc",
            power: 280,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Subaru%20Impreza%20WRX%20STI.JPG"
        },
        {
            id: 7,
            brand: "Nissan",
            model: "370Z",
            color: "Gris",
            power: 328,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Nissan%20370z.jpg"
        },
        {
            id: 8,
            brand: "Toyota",
            model: "GR86",
            color: "Rouge",
            power: 234,
            imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Toyota%20GR86.jpg"
        }
    ]);

    lastId = signal<number>(this.listeVoitures()[this.listeVoitures().length-1].id +1);
    copieListe = this.listeVoitures();
 
    getAllCars(){
        return this.listeVoitures;
    }

    addCar(newcar : Car){
        newcar.id = this.lastId();
        this.listeVoitures.update((liste) => [...liste, newcar])
        this.lastId.update((id) => id + 1)
    }

    deleteCar( idToDelete : number){
        this.listeVoitures.update((liste)=>liste.filter((v) => v.id != idToDelete));
    }

    search(brandToSearch : string, modelToSearch:string){
        this.listeVoitures.set(this.copieListe);
        this.listeVoitures.update((liste)=>liste.filter((c) => c.model.toUpperCase().includes(modelToSearch.toUpperCase()) && c.brand.toUpperCase().includes(brandToSearch.toUpperCase())));
    }

    getCarById(id : number){
        const index = this.listeVoitures().findIndex((v) => v.id === id);

        if(index === -1){
            return;
        }
        return this.listeVoitures()[index];
    }

    updateCar(newCar : Car){
        const index = this.listeVoitures().findIndex((v) => v.id === newCar.id);
        if(index == -1){
            return;
        }
        this.listeVoitures()[index] = newCar;
    }

}
