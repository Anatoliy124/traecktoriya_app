import { useEffect, useState } from "react"
import { Button, Container, Typography } from "@mui/material"
import type { Vehicle } from "../entities/vehicle/types"
import { useVehicles } from "../entities/vehicle/useVehicles"
import { useVehicleStore } from "../entities/vehicle/store"
import { VehicleTable } from "../widgets/vehicle-table/VehicleTable"
import { VehicleEditModal } from "../widgets/vehicle-table/VehicleEditModal"
import { VehicleAddModal } from "../widgets/vehicle-table/VehicleAddModal"

export const VehiclesPage = () => {
  const { data } = useVehicles()
  const setVehicles = useVehicleStore(s => s.setVehicles)
  const vehicles = useVehicleStore(s => s.vehicles)
  const removeVehicle = useVehicleStore(s => s.removeVehicle)
  const [editVehicle, setEditVehicle] = useState<Vehicle | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const addVehicle = useVehicleStore(s => s.addVehicle)

const updateVehicle = useVehicleStore(s => s.updateVehicle)
useEffect(() => {
    if (data && vehicles.length === 0) {
      setVehicles(data.filter((v): v is Vehicle => !!v))
    }
  }, [data, vehicles, setVehicles])

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Vehicles
      </Typography>

      <VehicleTable
  vehicles={vehicles}
  onDelete={(id) => {
    if (confirm("Delete vehicle?")) removeVehicle(id)
  }}
  onEdit={(v) => {
    setEditVehicle(v)
    setModalOpen(true)
  }}
/>
<Button variant="contained" onClick={() => setAddModalOpen(true)} sx={{ mb: 2 }}>
  Add Vehicle
</Button>
<VehicleAddModal
  open={addModalOpen}
  onClose={() => setAddModalOpen(false)}
  onAdd={(v) => addVehicle({ ...v, id: Date.now() })} // id генерируем локально
/>
<VehicleEditModal
  open={modalOpen}
  onClose={() => setModalOpen(false)}
  vehicle={editVehicle}
  onSave={(id, data) => updateVehicle(id, data)}
/>
    </Container>
  )
}