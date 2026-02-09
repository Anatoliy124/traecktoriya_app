export interface Vehicle {
    id: number,
    name: string,
    model: string,
    year: number,
    color: string,
    price: number,
    latitude: number,
    longitude: number,
}

export type CreateVehicleDTO = Omit<Vehicle, 'id'>