"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/app/components/ui/breadcrumb"
import { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React from "react"

const ROUTE_NAME_MAP: Record<string, string> = {
  dashboard: "Dashboard",
  teacher: "Teacher",
  courses: "Courses",
  create: "Create",
  students: "Students",
  settings: "Settings",
  assignments: "Assignments",
  schedule: "Schedule",
  notifications: "Notifications",
}

export function DynamicBreadcrumb() {
  const pathname = usePathname()

  // Tách URL thành mảng, bỏ phần tử rỗng
  const paths = pathname.split("/").filter((path) => path)

  return (
    <Breadcrumb className="hidden md:flex">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={"/dashboard" as Route}>Dashboard</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {paths.map((path, index) => {
          if (path === "teacher" || path === "dashboard") return null

          const isLast = index === paths.length - 1
          const href = `/${paths.slice(0, index + 1).join("/")}`
          const label = ROUTE_NAME_MAP[path] || path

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
