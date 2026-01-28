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
      <div className="inline-flex items-center justify-center bg-white border border-tab-border rounded-[24px] mb-4 w-fit overflow-hidden">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-6 py-2 text-sm font-medium transition-all leading-6 ${
              activeTab === tab.id
                ? "text-white bg-blue-600 font-bold"
                : "text-tab-text hover:bg-gray-100"
            } ${index === 0 ? "rounded-l-[24px]" : ""} ${
              index === tabs.length - 1 ? "rounded-r-[24px]" : ""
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
