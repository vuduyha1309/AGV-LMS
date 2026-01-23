"use client"

import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ADD_STUDENT_MODAL, COURSE_STUDENTS_ICONS } from "@/lib/constants"
import { AvailableStudentResult } from "@/lib/types/course.types"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface AddStudentModalProps {
  isOpen: boolean
  onClose: () => void
  students: AvailableStudentResult[]
  selectedIds: Set<string>
  onToggleSelect: (id: string) => void
  searchTerm: string
  onSearchChange: (value: string) => void
  isLoading: boolean
  isEnrolling: boolean
  onEnroll: () => void
  selectedCount: number
}

// eslint-disable-next-line max-lines-per-function
export function AddStudentModal({
  isOpen,
  onClose,
  students,
  selectedIds,
  onToggleSelect,
  searchTerm,
  onSearchChange,
  isLoading,
  isEnrolling,
  onEnroll,
  selectedCount,
}: AddStudentModalProps) {
  if (isLoading) {
    return <DashboardLoading />
  }
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-hidden rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <COURSE_STUDENTS_ICONS.ADD_STUDENT className="h-5 w-5" />
            {ADD_STUDENT_MODAL.TITLE}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={ADD_STUDENT_MODAL.SEARCH_PLACEHOLDER}
              className="pl-10 h-9 bg-input/30 rounded-3xl"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          {/* Student List */}
          <div className="border rounded-lg max-h-[400px] overflow-y-auto">
            {isLoading ? (
              <div className="p-8 text-center text-muted-foreground">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto" />
              </div>
            ) : students.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                {searchTerm
                  ? ADD_STUDENT_MODAL.EMPTY_MESSAGE
                  : ADD_STUDENT_MODAL.ALL_ENROLLED_MESSAGE}
              </div>
            ) : (
              <div className="divide-y">
                {students.map((student) => {
                  const isSelected = selectedIds.has(student.id)
                  const initial = student.name?.charAt(0).toUpperCase() ?? "S"

                  return (
                    <div
                      key={student.id}
                      className={cn(
                        "p-4 hover:bg-muted/50 cursor-pointer transition-colors",
                        isSelected && "bg-primary/5"
                      )}
                      onClick={() => onToggleSelect(student.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={student.image ?? ""} />
                            <AvatarFallback className="bg-muted text-muted-foreground font-bold">
                              {initial}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">
                              {student.name ?? "Chưa đặt tên"}
                            </p>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                            <p className="text-xs text-muted-foreground/70">
                              Mã SV: {student.studentCode}
                            </p>
                          </div>
                        </div>
                        <Checkbox checked={isSelected} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            className="rounded-full"
            onClick={onClose}
            disabled={isEnrolling}
          >
            {ADD_STUDENT_MODAL.CANCEL_BTN}
          </Button>
          <Button
            onClick={onEnroll}
            disabled={selectedCount === 0 || isEnrolling}
            className="rounded-full min-w-[100px]"
          >
            <COURSE_STUDENTS_ICONS.ADD_STUDENT className="h-4 w-4 mr-2" />
            {ADD_STUDENT_MODAL.SUBMIT_BTN(selectedCount)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
