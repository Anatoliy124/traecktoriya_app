import axios from "axios";
import type { Vehicle } from "./types";

const api = axios.create({
    baseURL: "https://task.tspb.su/test-task"
})


export const getVehicles = async (): Partial<Vehicle[]> => {
    const res = await api.get("/vehicles")
    return res.data
}

export const deleteVehicle = async (id: number) => {
    await api.delete(`/vehicles/${id}`)
  }


export const updateVehicle = (id: number, data: Partial<Vehicle>) => {
    api.put(`/vehicles/${id}`)
}
