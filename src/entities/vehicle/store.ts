import { create } from "zustand"
import type { Vehicle } from "./types"

interface VehicleState {
  vehicles: Vehicle[]
  setVehicles: (v: Vehicle[]) => void
  removeVehicle: (id: number) => void
  updateVehicle: (id: number, data: Partial<Vehicle>) => void
  addVehicle: (v: Vehicle) => void
}

export const useVehicleStore = create<VehicleState>((set) => ({
  vehicles: [],

  setVehicles: (v) => set({ vehicles: v }),

  removeVehicle: (id) =>
    set((s) => ({
      vehicles: s.vehicles.filter(v => v.id !== id)
    })),

  updateVehicle: (id, data) =>
    set((s) => ({
      vehicles: s.vehicles.map(v =>
        v.id === id ? { ...v, ...data } : v
      )
    })),

  addVehicle: (v) =>
    set((s) => ({
      vehicles: [...s.vehicles, v]
    })),
}))
