import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface SuccessDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  message?: string
}

export function SuccessDialog({ open, onOpenChange, message }: SuccessDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-primary/20 ">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-black">Thành công</DialogTitle>
          <DialogDescription className="text-base text-black">{message}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 bg-primary text-white rounded-3xl hover:bg-primary/90 transition-colors"
          >
            Đóng
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
