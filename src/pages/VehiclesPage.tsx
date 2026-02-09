import React, { useState, useEffect } from "react"
import { Button, Container, Typography } from "@mui/material"
import type { Vehicle } from "../entities/vehicle/types"
import { useVehicles } from "../entities/vehicle/useVehicles"
import { useVehicleStore } from "../entities/vehicle/store"
import { VehicleTable } from "../widgets/vehicle-table/VehicleTable"
import { VehicleEditModal } from "../widgets/vehicle-table/VehicleEditModal"
import { VehicleAddModal } from "../widgets/vehicle-table/VehicleAddModal"
import { Select, MenuItem, FormControl, InputLabel } from "@mui/material"
import { VehicleMap } from "../widgets/vehicle-map/VehicleMap"
import { TablePagination } from "@mui/material"

export const VehiclesPage = () => {
  const { data } = useVehicles()
  const setVehicles = useVehicleStore(s => s.setVehicles)
  const vehicles = useVehicleStore(s => s.vehicles)
  const removeVehicle = useVehicleStore(s => s.removeVehicle)
  const [editVehicle, setEditVehicle] = useState<Vehicle | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const addVehicle = useVehicleStore(s => s.addVehicle)
  const [sortField, setSortField] = useState<"year" | "price" | "">("")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
  const updateVehicle = useVehicleStore(s => s.updateVehicle)
  const sortedVehicles = [...vehicles].sort((a, b) => {
    if (!sortField) return 0
    const valA = a[sortField]
    const valB = b[sortField]
    if (valA < valB) return sortOrder === "asc" ? -1 : 1
    if (valA > valB) return sortOrder === "asc" ? 1 : -1
    return 0
  })
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)
  const paginatedVehicles = sortedVehicles.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  )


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
  vehicles={paginatedVehicles}
  onDelete={(id) => removeVehicle(id)}
  onEdit={(v) => {
    setEditVehicle(v)
    setModalOpen(true)
  }}
/>
<TablePagination
  component="div"
  count={sortedVehicles.length} // всего элементов
  page={page}
  onPageChange={(event, newPage) => setPage(newPage)}
  rowsPerPage={rowsPerPage}
  onRowsPerPageChange={(event) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }}
  rowsPerPageOptions={[5, 10, 20]}
/>
<Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
  Vehicles Map
</Typography>
<VehicleMap vehicles={vehicles} />
<VehicleMap vehicles={vehicles} />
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
<FormControl sx={{ mb: 2, minWidth: 150, mr: 2 }}>
  <InputLabel>Sort by</InputLabel>
  <Select
    value={sortField}
    label="Sort by"
    onChange={(e) => setSortField(e.target.value as "year" | "price" | "")}
  >
    <MenuItem value="">None</MenuItem>
    <MenuItem value="year">Year</MenuItem>
    <MenuItem value="price">Price</MenuItem>
  </Select>
</FormControl>

<FormControl sx={{ mb: 2, minWidth: 120 }}>
  <InputLabel>Order</InputLabel>
  <Select
    value={sortOrder}
    label="Order"
    onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
  >
    <MenuItem value="asc">Ascending</MenuItem>
    <MenuItem value="desc">Descending</MenuItem>
  </Select>
</FormControl>
    </Container>
  )
}