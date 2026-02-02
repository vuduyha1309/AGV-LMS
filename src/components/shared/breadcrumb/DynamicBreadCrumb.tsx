"use client"

import { useBreadcrumb } from "@/components/shared/breadcrumb/BreadCrumbContext"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { BREADCRUMB_BASE_PATH, BREADCRUMB_SKIP_PATHS, ROUTE_NAME_MAP } from "@/lib/constants/index"
import { UserRole } from "@prisma/client"
import { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React from "react"

interface DynamicBreadcrumbProps {
  role: UserRole
}

export function DynamicBreadcrumb({ role }: DynamicBreadcrumbProps) {
  const pathname = usePathname()
  const basePath = BREADCRUMB_BASE_PATH[role]
  const { labels } = useBreadcrumb()
  const paths = pathname.split("/").filter((path) => path)

  return (
    <Breadcrumb className="hidden md:flex">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={basePath as Route}>Bảng điều khiển</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {paths.map((path, index) => {
          // Skip role prefixes and dashboard
          if (BREADCRUMB_SKIP_PATHS.includes(path)) return null

          const isLast = index === paths.length - 1
          const href = `/${paths.slice(0, index + 1).join("/")}`
          // Ưu tiên: Context labels > ROUTE_NAME_MAP > Truncated ID
          const label = labels[path] || ROUTE_NAME_MAP[path] || truncateId(path)

          return (
            <React.Fragment key={path}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="font-medium text-foreground">{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={href as Route}>{label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function truncateId(id: string): string {
  if (id.length === 36 && id.includes("-")) {
    return `#${id.slice(0, 8)}...`
  }
  return id
}
