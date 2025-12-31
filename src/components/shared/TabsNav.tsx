"use client"

interface TabItem {
  id: string
  label: string
}

interface TabsNavProps {
  tabs: TabItem[]
  activeTab: string
  onTabChange: (tabId: string) => void
}

export default function TabsNav({ tabs, activeTab, onTabChange }: TabsNavProps) {
  return (
    <div className="flex">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-7 py-2 font-medium transition-colors whitespace-nowrap text-sm ${
            activeTab === tab.id
              ? "text-black border-t border-b border-gray-300 "
              : "text-gray-600 hover:text-gray-900 border-t border-b border-gray-200 "
          } ${index === 0 ? "rounded-l-full border-l" : ""} ${
            index === tabs.length - 1 ? "rounded-r-full border-r" : ""
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
