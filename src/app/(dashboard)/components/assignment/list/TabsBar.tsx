"use client"

import { useState } from "react"

interface Tab {
  id: string
  label: string
}

interface TabsBarProps {
  tabs: Tab[]
  defaultTab?: string
  onTabChange?: (tabId: string) => void
  children?: React.ReactNode
}

export function TabsBar({ tabs, defaultTab, onTabChange, children }: TabsBarProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id || "")

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId)
    onTabChange?.(tabId)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="inline-flex items-center justify-center bg-white border border-tab-border rounded-tab mb-4 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-2 py-1 text-sm font-medium transition-all leading-6 ${
              activeTab === tab.id
                ? "text-tab-text bg-search-bg rounded-md font-bold"
                : "text-tab-text hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {children}
    </div>
  )
}
