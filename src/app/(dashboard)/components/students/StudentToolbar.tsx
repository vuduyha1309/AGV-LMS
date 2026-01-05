"use client"

import { Search, Plus } from "lucide-react"
import { Input } from "@/app/components/ui/input"
import { Button } from "@/app/components/ui/button"

interface StudentToolbarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  onAddClick?: () => void
}

export const StudentToolbar = ({ searchTerm, onSearchChange, onAddClick }: StudentToolbarProps) => {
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

      <Button
        onClick={onAddClick}
        className="h-11 rounded-full bg-primary hover:bg-primary/90 px-6 font-medium shadow-sm transition-colors"
      >
        <Plus className="mr-2 h-4 w-4" />
        Thêm sinh viên
      </Button>
    </div>
  )
}
