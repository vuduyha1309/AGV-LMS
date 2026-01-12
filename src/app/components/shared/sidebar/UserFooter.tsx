import logout from "@/app/(auth)/data/mutations/logout.mutation"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/app/components/ui/sidebar"
import { useCurrentUser } from "@/app/users/hooks/useCurrentUser"
import { AUTH_ROUTES } from "@/lib/constants/routes.constants"

import { useMutation } from "@blitzjs/rpc"
import { ChevronsUpDown, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

export function UserFooter() {
  const router = useRouter()
  const currentUser = useCurrentUser()
  const [logoutMutation] = useMutation(logout)

  const handleLogout = async () => {
    await logoutMutation()
    router.push(AUTH_ROUTES.LOGIN)
  }

  const userInitials = currentUser?.name
    ? currentUser.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U"

  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <LogOut />
            <div onClick={handleLogout} className="cursor-pointer">
              Đăng xuất
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage src={currentUser?.name || ""} alt={currentUser?.name || "User"} />
              <AvatarFallback className="rounded-lg">{userInitials}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">{currentUser?.name || "User"}</span>
              <span className="truncate text-xs text-muted-foreground">
                {currentUser?.email || "No email"}
              </span>
            </div>
            <ChevronsUpDown className="ml-auto size-4" />
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  )
}
