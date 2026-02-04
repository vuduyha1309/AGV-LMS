"use client"

import { useBreadcrumb } from "@/components/shared/breadcrumb/BreadCrumbContext"
import { useEffect } from "react"

/**
 * Hook to set custom breadcrumb label for a given ID
 * @param id The path segment or ID to replace
 * @param label The new label to display
 */
export function useBreadcrumbLabel(id: string, label?: string | null) {
  const { setLabel } = useBreadcrumb()

  useEffect(() => {
    if (label && id) {
      setLabel(id, label)
    }
  }, [id, label, setLabel])
}
