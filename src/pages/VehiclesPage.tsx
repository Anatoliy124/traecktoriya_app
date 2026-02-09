import { Container, Typography } from "@mui/material"
import { useVehicles } from "../entities/vehicle/useVehicles"
import { VehicleTable } from "../widgets/vehicle-table/VehicleTable"

export const VehiclesPage = () => {
  const { data = [], isLoading } = useVehicles()

  if (isLoading) return <div>Loading...</div>

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Vehicles
      </Typography>

      <VehicleTable
        vehicles={data}
        onDelete={(id) => console.log("delete", id)}
        onEdit={(v) => console.log("edit", v)}
      />
    </Container>
  )
}