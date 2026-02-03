"use client"

import { createContext, ReactNode, useCallback, useContext, useState } from "react"

interface BreadcrumbContextType {
  labels: Record<string, string>
  setLabel: (id: string, label: string) => void
  clearLabels: () => void
}

const BreadcrumbContext = createContext<BreadcrumbContextType | null>(null)

export function BreadcrumbProvider({ children }: { children: ReactNode }) {
  const [labels, setLabels] = useState<Record<string, string>>({})

  const setLabel = useCallback((id: string, label: string) => {
    setLabels((prev) => {
      if (prev[id] === label) return prev
      return { ...prev, [id]: label }
    })
  }, [])

  const clearLabels = useCallback(() => {
    setLabels({})
  }, [])

  return (
    <BreadcrumbContext.Provider value={{ labels, setLabel, clearLabels }}>
      {children}
    </BreadcrumbContext.Provider>
  )
}

export function useBreadcrumb() {
  const context = useContext(BreadcrumbContext)
  if (!context) {
    throw new Error("useBreadcrumb must be used within BreadcrumbProvider")
  }
  return context
}
