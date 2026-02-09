import { useEffect } from "react"
import { Container, Typography } from "@mui/material"
import { useVehicles } from "../entities/vehicle/useVehicles"
import { VehicleTable } from "../widgets/vehicle-table/VehicleTable"
import { useVehicleStore } from "../entities/vehicle/store"

export const VehiclesPage = () => {
  const { data } = useVehicles()
  const setVehicles = useVehicleStore(s => s.setVehicles)
  const vehicles = useVehicleStore(s => s.vehicles)
  const removeVehicle = useVehicleStore(s => s.removeVehicle)

  useEffect(() => {
    if (data && vehicles.length === 0) {
      setVehicles(data)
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
          if (confirm("Delete vehicle?")) {
            removeVehicle(id)
          }
        }}
        onEdit={(v) => console.log("edit", v)}
      />
    </Container>
  )
}