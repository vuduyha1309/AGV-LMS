"use client"

interface StudentToolbarProps {
  currentTab: "MINE" | "ALL"
  onTabChange: (tab: "MINE" | "ALL") => void
  action?: React.ReactNode
}

export const StudentToolbar = ({ currentTab, onTabChange, action }: StudentToolbarProps) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
      <div className="inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground shrink-0">
        <button
          onClick={() => onTabChange("MINE")}
          className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
            currentTab === "MINE" ? "bg-background text-foreground shadow-sm" : ""
          }`}
        >
          Học viên của tôi
        </button>
        <button
          onClick={() => onTabChange("ALL")}
          className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
            currentTab === "ALL" ? "bg-background text-foreground shadow-sm" : ""
          }`}
        >
          Tất cả hệ thống
        </button>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
