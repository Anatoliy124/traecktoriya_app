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
  vehicle: Vehicle | null
  onSave: (id: number, data: { name: string; price: number }) => void
}

interface FormValues {
  name: string
  price: number
}

export const VehicleEditModal = ({ open, onClose, vehicle, onSave }: Props) => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: { name: "", price: 0 }
  })

  React.useEffect(() => {
    if (vehicle) {
      reset({ name: vehicle.name, price: vehicle.price })
    }
  }, [vehicle, reset])

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    if (vehicle) {
      onSave(vehicle.id, data)
      onClose()
    }
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit Vehicle</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, width: 400 }}>
          <TextField label="Name" {...register("name", { required: true })} />
          <TextField label="Price" type="number" {...register("price", { required: true, valueAsNumber: true })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}