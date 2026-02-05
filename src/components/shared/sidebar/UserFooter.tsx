import logout from "@/app/(auth)/data/mutations/logout.mutation"
import { useCurrentUser } from "@/app/(dashboard)/data/queries/users/hooks/useCurrentUser"
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuUser,
} from "@/components/ui/sidebar"
import { AUTH_ROUTES } from "@/lib/constants/routes.constants"

import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"

export function UserFooter() {
  const router = useRouter()
  const currentUser = useCurrentUser()
  const [logoutMutation] = useMutation(logout)

  const handleLogout = async () => {
    await logoutMutation()
    router.push(AUTH_ROUTES.LOGIN)
  }

  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuUser
            user={{
              name: currentUser?.name,
              email: currentUser?.email,
              image: currentUser?.image,
            }}
            onLogout={handleLogout}
          />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  )
}
