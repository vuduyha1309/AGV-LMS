import { SidebarHeader, SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar"
import Image from "next/image"
export function SidebarLogo() {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <div className="flex flex-col items-start gap-2 px-2">
            <div>
              <Image src="/image.webp" alt="AGV Academy Logo" width={140} height={60} />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-normal">Hệ thống quản lý học tập</p>
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  )
}
