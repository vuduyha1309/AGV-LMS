"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/app/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/app/components/ui/sidebar"
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronRight,
  FileText,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { SidebarLogo } from "src/app/components/shared/sidebar/SidebarLogo"
import { UserFooter } from "src/app/components/shared/sidebar/UserFooter"

const items = {
  platform: [
    { title: "Bảng điều khiển", url: "/dashboard", icon: LayoutDashboard },
    {
      title: "Khóa học",
      icon: BookOpen,
      items: [
        { title: "Tất cả khóa học", url: "/teacher/courses" },
        { title: "Tạo mới", url: "/teacher/courses/create" },
      ],
    },
    { title: "Sinh viên", url: "/dashboard/students", icon: Users, badge: "Mới" },
    { title: "Bài tập", url: "/dashboard/assignments", icon: FileText, badge: "12" },
    { title: "Lịch trình", url: "/dashboard/schedule", icon: Calendar },
  ],
  system: [
    { title: "Thông báo", url: "/dashboard/notifications", icon: Bell, badge: "3" },
    { title: "Cài đặt", url: "/dashboard/settings", icon: Settings },
  ],
}

export function TeacherSidebar() {
  const pathname = usePathname()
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
              {items.platform.map((item) => {
                const isGroupActive = item.items?.some((sub) => sub.url === pathname)
                return item.items ? (
                  <Collapsible
                    key={item.title}
                    asChild
                    defaultOpen={isGroupActive}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip={item.title} isActive={isGroupActive}>
                          {item.icon && <item.icon />}
                          <span>{item.title}</span>
                          <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild isActive={pathname === subItem.url}>
                                <a href={subItem.url}>
                                  <span>{subItem.title}</span>
                                </a>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                ) : (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      isActive={pathname === item.url}
                    >
                      <a href={item.url}>
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto text-xs text-muted-foreground">
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 2: System */}
        <SidebarGroup>
          <SidebarGroupLabel>Hệ thống</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.system.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title} isActive={pathname === item.url}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto text-xs text-muted-foreground">{item.badge}</span>
                      )}
                    </a>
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
