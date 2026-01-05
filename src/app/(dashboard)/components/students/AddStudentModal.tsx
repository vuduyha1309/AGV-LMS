"use client"

import { Plus, Loader2 } from "lucide-react"
import { useAddStudent } from "@/app/hooks/useAddStudent"

// Import UI Components
import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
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

interface AddStudentModalProps {
  onSuccess?: () => void
}

export function AddStudentModal({ onSuccess }: AddStudentModalProps) {
  const { isOpen, setIsOpen, form, handleCreateStudent, handleCancel, isLoading } = useAddStudent({
    onSuccess,
  })

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2 px-6 h-10 font-medium shadow-sm transition-all">
          <Plus className="w-4 h-4" /> Thêm sinh viên
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] p-6 rounded-2xl border-none shadow-xl bg-background">
        <DialogHeader className="mb-4 space-y-3">
          <DialogTitle className="text-xl font-bold text-foreground tracking-tight">
            Thêm sinh viên mới
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
            Nhập địa chỉ email sinh viên để tạo tài khoản mới. Mật khẩu ngẫu nhiên sẽ được tạo tự
            động.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleCreateStudent} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-semibold text-foreground ml-1">
                    Email sinh viên
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="sinhvien@example.com"
                      className="h-11 rounded-xl border-input bg-muted/20 focus:bg-background focus:border-ring focus:ring-4 focus:ring-ring/20 transition-all text-base"
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage className="ml-1 text-xs text-destructive" />
                </FormItem>
              )}
            />

            <DialogFooter className="flex gap-3 sm:justify-end mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isLoading}
                className="rounded-full px-6 h-10 border-input text-muted-foreground hover:bg-accent hover:text-accent-foreground font-medium"
              >
                Hủy
              </Button>

              <Button
                type="submit"
                disabled={isLoading}
                className="rounded-full px-6 h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-sm hover:shadow"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang xử lý...
                  </>
                ) : (
                  "Thêm sinh viên"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
