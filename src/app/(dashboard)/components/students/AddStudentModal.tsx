"use client"

import { useAddStudent } from "@/app/hooks/student/useAddStudent"
import { Loader2, Plus } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Button } from "@/app/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import { ADD_STUDENT_UI } from "@/lib/constants/student.constants"

interface StudentPreview {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
}

interface ExistingStudentListProps {
  students?: StudentPreview[] | null
}

const ExistingStudentList = ({ students }: ExistingStudentListProps) => {
  if (!students || students.length === 0) return null

  return (
    <div className="space-y-2 animate-in fade-in zoom-in-95 duration-300 pt-2">
      <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar">
        {students.map((student) => (
          <div
            key={student.id}
            className="flex items-center gap-3 bg-card p-3 rounded-xl border border-border shadow-sm hover:shadow-md transition-all cursor-default"
          >
            <Avatar className="h-10 w-10 border border-border">
              <AvatarImage src={student.image || ""} />
              <AvatarFallback className="bg-muted text-muted-foreground text-xs font-bold">
                {student.name
                  ? student.name.charAt(0).toUpperCase()
                  : ADD_STUDENT_UI.PREVIEW.DEFAULT_AVATAR}
              </AvatarFallback>
            </Avatar>

            <div className="overflow-hidden flex-1">
              <p className="text-sm font-semibold text-foreground truncate leading-snug">
                {student.name || ADD_STUDENT_UI.PREVIEW.DEFAULT_NAME}
              </p>
              <p className="text-xs text-muted-foreground truncate font-medium">{student.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// 3. Component Footer
interface ModalFooterProps {
  onCancel: () => void
  isLoading: boolean
}

const ModalFooter = ({ onCancel, isLoading }: ModalFooterProps) => {
  return (
    <DialogFooter className="flex gap-3 sm:justify-end mt-6">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={isLoading}
        className="rounded-full px-6 h-10 border-input text-muted-foreground hover:bg-accent hover:text-accent-foreground font-medium"
      >
        {ADD_STUDENT_UI.FORM.CANCEL_BTN}
      </Button>

      <Button
        type="submit"
        disabled={isLoading}
        className="rounded-full px-6 h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-sm hover:shadow"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {ADD_STUDENT_UI.FORM.LOADING_BTN}
          </>
        ) : (
          ADD_STUDENT_UI.FORM.SUBMIT_BTN
        )}
      </Button>
    </DialogFooter>
  )
}

// --- MAIN COMPONENT ---

interface AddStudentModalProps {
  onSuccess?: () => void
}

export function AddStudentModal({ onSuccess }: AddStudentModalProps) {
  const {
    isOpen,
    setIsOpen,
    form,
    handleCreateStudent,
    handleCancel,
    isLoading,
    existingStudents,
  } = useAddStudent({ onSuccess })

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2 px-6 h-10 font-medium shadow-sm transition-all">
          <Plus className="w-4 h-4" /> {ADD_STUDENT_UI.TRIGGER_BTN}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] p-6 rounded-2xl border-none shadow-xl bg-background transition-all">
        <DialogHeader className="mb-4 space-y-3">
          <DialogTitle className="text-xl font-bold text-foreground tracking-tight">
            {ADD_STUDENT_UI.TITLE}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
            {ADD_STUDENT_UI.DESC}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleCreateStudent} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-foreground ml-1">
                    {ADD_STUDENT_UI.FORM.EMAIL_LABEL}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder={ADD_STUDENT_UI.FORM.EMAIL_PLACEHOLDER}
                      autoComplete="off"
                      className="h-11 rounded-xl border-input bg-muted/20 focus:bg-background focus:border-ring focus:ring-4 focus:ring-ring/20 transition-all text-base"
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage className="ml-1 text-xs text-destructive" />
                </FormItem>
              )}
            />

            <ExistingStudentList students={existingStudents as StudentPreview[]} />

            <ModalFooter onCancel={handleCancel} isLoading={isLoading} />
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
