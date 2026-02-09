import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteVehicle } from "./api"

export const useDeleteVehicle = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: deleteVehicle,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicles"] })
    }
  })
}