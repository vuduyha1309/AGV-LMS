import getCurrentUser from "@/app/(dashboard)/data/queries/users/get-current-user.query"
import { useQuery } from "@blitzjs/rpc"

export function useCurrentUser() {
  const [user] = useQuery(getCurrentUser, null)
  return user
}
