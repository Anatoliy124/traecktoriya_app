import { useQuery } from "@tanstack/react-query"
import { getVehicles } from "./api"

export const useVehicles = () => {
  return useQuery({
    queryKey: ["vehicles"],
    queryFn: getVehicles,
    select: (res) => res.data
  })
}
