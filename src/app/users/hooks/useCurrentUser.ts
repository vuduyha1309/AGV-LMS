import getCurrentUser from "@/app/users/queries/get-current-user.queries"
import { useQuery } from "@blitzjs/rpc"

export const useCurrentUser = () => {
  const [user] = useQuery(getCurrentUser, null)
  return user
}
