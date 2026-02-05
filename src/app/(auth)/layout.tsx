import { useAuthenticatedBlitzContext } from "@/app/blitz-server"
import React from "react"

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  try {
    await useAuthenticatedBlitzContext({
      redirectAuthenticatedTo: "/",
    })
  } catch (error) {
    throw error
    // This prevents infinite redirect loop
  }
  return <>{children}</>
}
