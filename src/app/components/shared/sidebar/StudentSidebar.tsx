"use client"

import { SidebarLogo } from "@/app/components/shared/sidebar/SidebarLogo"
import { UserFooter } from "@/app/components/shared/sidebar/UserFooter"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/app/components/ui/sidebar"
import { STUDENT_SIDEBAR_ITEMS } from "@/lib/constants/sidebar.constants"

import { useNotifications } from "@/app/hooks/notification"
import { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"

// eslint-disable-next-line max-lines-per-function
export function StudentSidebar() {
  const pathname = usePathname()
  const { notifications } = useNotifications()
  const unreadCount = notifications.filter((n) => !n.isRead).length
  return (
    <Sidebar collapsible="icon" variant="inset">
      {/* --- HEADER: LOGO --- */}
      <SidebarLogo />
      {/* --- CONTENT: MENU --- */}
      <SidebarContent>
        {/* Group 1: Platform */}
        <SidebarGroup>
          <SidebarGroupLabel>Nền tảng</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {STUDENT_SIDEBAR_ITEMS.platform.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    isActive={pathname.startsWith(item.url)}
                  >
                    <Link href={item.url as Route}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto text-xs text-muted-foreground">{item.badge}</span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 2: System */}
        <SidebarGroup>
          <SidebarGroupLabel>Hệ thống</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {STUDENT_SIDEBAR_ITEMS.system.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    isActive={pathname.startsWith(item.url)}
                  >
                    <Link href={item.url as Route}>
                      <item.icon />
                      <span>{item.title}</span>
                      {item.badgeKey === "notifications" && (
                        <span className="ml-auto text-xs text-muted-foreground">{unreadCount}</span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      {/* --- FOOTER*/}
      <UserFooter />
    </Sidebar>
  )
}
