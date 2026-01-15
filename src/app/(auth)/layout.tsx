import { useAuthenticatedBlitzContext } from "@/app/blitz-server"
import React from "react"

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  await useAuthenticatedBlitzContext({
    redirectAuthenticatedTo: "/",
  })
  return <>{children}</>
}
