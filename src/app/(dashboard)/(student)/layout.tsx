import { getBlitzContext } from "@/app/blitz-server"
import { BreadcrumbProvider } from "@/components/shared/breadcrumb/BreadCrumbContext"
import { DynamicBreadcrumb } from "@/components/shared/breadcrumb/DynamicBreadCrumb"
import { StudentSidebar } from "@/components/shared/sidebar/StudentSidebar"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { CLIENT_AUTH } from "@/lib/constants"
import { UserRole } from "@prisma/client"
import { redirect } from "next/navigation"

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const ctx = await getBlitzContext()

  if (!ctx.session.userId) {
    redirect(CLIENT_AUTH.REDIRECT.LOGIN)
  }

  if (ctx.session.role !== UserRole.STUDENT) {
    redirect(CLIENT_AUTH.REDIRECT.TEACHER_DASHBOARD)
  }

  return (
    <BreadcrumbProvider>
      <SidebarProvider className="sidebar-gradient">
        {/* Sidebar */}
        <StudentSidebar />

        <SidebarInset className="overflow-x-hidden w-auto">
          {/* Collapse sidebar */}
          <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <DynamicBreadcrumb role={UserRole.STUDENT} />
            </div>
          </header>

          {/* Page Content */}
          <div className="flex flex-1 flex-col">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-0">{children}</div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </BreadcrumbProvider>
  )
}
