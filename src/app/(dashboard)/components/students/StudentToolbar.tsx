"use client"

import { Search } from "lucide-react"
import { Input } from "@/app/components/ui/input"

interface StudentToolbarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  action?: React.ReactNode
}

export const StudentToolbar = ({ searchTerm, onSearchChange, action }: StudentToolbarProps) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="relative w-full sm:w-[320px]">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

        <Input
          placeholder="Lọc sinh viên..."
          className="pl-10 h-11 rounded-full bg-muted border-transparent focus-visible:bg-background focus-visible:border-primary text-sm transition-all"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {action && <div>{action}</div>}
    </div>
  )
}
