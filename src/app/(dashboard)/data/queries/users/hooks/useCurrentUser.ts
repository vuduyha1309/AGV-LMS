import getCurrentUser from "@/app/(dashboard)/data/queries/users/queries/getCurrentUser"
import { useQuery } from "@blitzjs/rpc"

export const useCurrentUser = () => {
  const [user] = useQuery(getCurrentUser, null)
  return user
}
