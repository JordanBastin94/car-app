export interface Car{
    id : number;
    brand : string;
    model : string;
    color : string;
    power : number;
    imageUrl : string
}

export interface UpdateCarModel{
    color: string,
    power : number,
    imageUrl : string
}