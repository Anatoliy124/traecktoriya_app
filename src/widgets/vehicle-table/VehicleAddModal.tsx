import React from "react"
import { useForm } from "react-hook-form"
import type { SubmitHandler } from "react-hook-form"
import type { Vehicle } from "../../entities/vehicle/types"
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button
} from "@mui/material"

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (vehicle: Omit<Vehicle, "id">) => void
}

interface FormValues {
  name: string
  model: string
  year: number
  color: string
  price: number
  latitude: number
  longitude: number
}

export const VehicleAddModal = ({ open, onClose, onAdd }: Props) => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      name: "",
      model: "",
      year: new Date().getFullYear(),
      color: "",
      price: 0,
      latitude: 0,
      longitude: 0
    }
  })

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onAdd(data)
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Vehicle</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, width: 400 }}>
          <TextField label="Name" {...register("name", { required: true })} />
          <TextField label="Model" {...register("model", { required: true })} />
          <TextField label="Year" type="number" {...register("year", { required: true, valueAsNumber: true })} />
          <TextField label="Color" {...register("color")} />
          <TextField label="Price" type="number" {...register("price", { required: true, valueAsNumber: true })} />
          <TextField label="Latitude" type="number" {...register("latitude", { valueAsNumber: true })} />
          <TextField label="Longitude" type="number" {...register("longitude", { valueAsNumber: true })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">Add</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}