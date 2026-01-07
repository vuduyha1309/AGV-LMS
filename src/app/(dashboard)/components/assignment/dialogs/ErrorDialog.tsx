import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog"

interface ErrorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  message: string
}

export function ErrorDialog({ open, onOpenChange, message }: ErrorDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-red-50 border-red-200">
        <DialogHeader>
          <DialogTitle className="text-red-600">Lỗi</DialogTitle>
          <DialogDescription className="text-red-700">{message}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Đóng
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
