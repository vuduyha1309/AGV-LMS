import { useQuery } from "@blitzjs/rpc"
import getCurrentUser from "src/app/users/queries/getCurrentUser"

export const useCurrentUser = () => {
  const [user] = useQuery(getCurrentUser, null)
  return user
}
