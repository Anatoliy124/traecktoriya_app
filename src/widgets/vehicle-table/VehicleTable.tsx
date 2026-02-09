import { DataGrid, type GridColDef } from "@mui/x-data-grid"
import type { Vehicle } from "../../entities/vehicle/types"
import { Box, IconButton } from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"

interface Props {
  vehicles: Vehicle[]
  onDelete: (id: number) => void
  onEdit: (vehicle: Vehicle) => void
}

export const VehicleTable = ({ vehicles, onDelete, onEdit }: Props) => {
  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", flex: 1 },
    { field: "model", headerName: "Model", flex: 1 },

    {
      field: "year",
      headerName: "Year",
      type: "number",
      flex: 1,
      sortable: true,
    },

    {
      field: "price",
      headerName: "Price",
      type: "number",
      flex: 1,
      sortable: true,
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      renderCell: (params) => (
        <Box>
          <IconButton onClick={() => onEdit(params.row)}>
            <EditIcon />
          </IconButton>

          <IconButton onClick={() => onDelete(params.row.id)}>
            <DeleteIcon />
          </IconButton>
        </Box>
      )
    }
  ]

  return (
    <DataGrid
      rows={vehicles}
      columns={columns}
      autoHeight
      pageSizeOptions={[5, 10, 20]}
      disableRowSelectionOnClick
    />
  )
}

