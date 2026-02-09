import axios from "axios";
import type { Vehicle } from "./types";

const api = axios.create({
    baseURL: "https://task.tspb.su/test-task"
})

export const getVehicles = () => {
    api.get<Vehicle[]>("/vehicles")
}

export const createVehicle = (data: Partial<Vehicle>) => {
    api.post("/vehicles", data)
}

export const updateVehicle = (id: number, data: Partial<Vehicle>) => {
    api.put(`/vehicles/${id}`)
}

export const deleteVehicle = (id: number) =>
  api.delete(`/vehicles/${id}`)
