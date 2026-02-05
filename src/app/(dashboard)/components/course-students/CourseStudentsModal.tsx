"use client"

import { useCourseStudentsContext } from "@/app/(dashboard)/components/course-students/context/course-students.context"
import { EmptyState } from "@/components/shared/empty-state"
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
import { ADD_STUDENT_MODAL, ARRAY_LENGTH, COURSE_STUDENTS_ICONS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

// eslint-disable-next-line max-lines-per-function
export function CourseStudentsModal() {
  const {
    isModalOpen,
    closeModal,
    availableStudents,
    selectedIds,
    toggleSelect,
    modalSearchTerm,
    setModalSearchTerm,
    isLoadingAvailable,
    isEnrolling,
    handleEnroll,
    remainingSlots,
    selectedCount,
    isExceedLimit,
  } = useCourseStudentsContext()

  return (
    <Dialog open={isModalOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="sm:max-w-3xl h-[90vh] sm:h-[80vh] flex flex-col p-0 overflow-hidden rounded-3xl gap-0">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="flex items-center gap-2">
            <COURSE_STUDENTS_ICONS.ADD_STUDENT className="h-5 w-5" />
            {ADD_STUDENT_MODAL.TITLE}
            <span className="ml-auto text-sm font-normal text-muted-foreground">
              {ADD_STUDENT_MODAL.REMAINING_SLOTS(
                remainingSlots === Infinity ? ADD_STUDENT_MODAL.UNLIMITED : remainingSlots
              )}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col p-6 pt-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={ADD_STUDENT_MODAL.SEARCH_PLACEHOLDER}
              className="pl-10 h-9 bg-input/30 rounded-3xl"
              value={modalSearchTerm}
              onChange={(e) => setModalSearchTerm(e.target.value)}
            />
          </div>

          {/* Student List */}
          <div className="flex-1 border rounded-xl overflow-y-auto">
            {isLoadingAvailable ? (
              <div className="p-8 text-center text-muted-foreground">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto" />
              </div>
            ) : availableStudents.length === ARRAY_LENGTH.EMPTY ? (
              <EmptyState
                variant="enrollment"
                title={
                  modalSearchTerm
                    ? ADD_STUDENT_MODAL.EMPTY_MESSAGE
                    : ADD_STUDENT_MODAL.ALL_ENROLLED_MESSAGE
                }
                size="sm"
              />
            ) : (
              <div className="divide-y">
                {availableStudents.map((student) => {
                  const isSelected = selectedIds.has(student.id)
                  const initial = student.name?.charAt(0).toUpperCase() ?? "S"

                  return (
                    <div
                      key={student.id}
                      className={cn(
                        "p-4 hover:bg-muted/50 cursor-pointer transition-colors",
                        isSelected && "bg-primary/5"
                      )}
                      onClick={() => toggleSelect(student.id)}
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

        <DialogFooter className="p-6 pt-2 flex items-center justify-end gap-2 border-t mt-auto">
          <div className="mr-auto text-sm">
            {isExceedLimit && (
              <span className="text-destructive font-medium">
                {ADD_STUDENT_MODAL.EXCEED_LIMIT(selectedCount - remainingSlots)}
              </span>
            )}
          </div>
          <Button
            variant="outline"
            className="rounded-full"
            onClick={closeModal}
            disabled={isEnrolling}
          >
            {ADD_STUDENT_MODAL.CANCEL_BTN}
          </Button>
          <Button
            onClick={handleEnroll}
            disabled={selectedCount === ARRAY_LENGTH.EMPTY || isEnrolling || isExceedLimit}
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
