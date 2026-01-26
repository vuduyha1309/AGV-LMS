import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface ErrorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  message: string
}

export function ErrorDialog({ open, onOpenChange, message }: ErrorDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-red-200">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-black">Lỗi</DialogTitle>
          <DialogDescription className="text-base text-black">{message}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 bg-red-500 text-white rounded-3xl hover:bg-red-700 transition-colors"
          >
            Đóng
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
