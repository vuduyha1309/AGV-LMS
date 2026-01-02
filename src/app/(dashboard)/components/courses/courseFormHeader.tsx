import { ChevronLeft, Eye, Save } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "src/app/components/ui/button"

interface FormHeaderProps {
  isSubmitting: boolean
  onSubmit: () => void
}
export function FormHeader({ isSubmitting, onSubmit }: FormHeaderProps) {
  const router = useRouter()

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full size-9 hover:bg-border"
          onClick={() => router.back()}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-3xl font-black text-foreground tracking-tight">Tạo Khóa Học Mới</h2>
          <p className="text-sm text-muted-foreground font-medium">
            Thiết kế hành trình giáo dục của bạn từ đầu
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="gap-1 px-4 h-10 rounded-3xl font-bold hover:bg-background hover:text-foreground"
          type="button"
        >
          <Eye className="h-4 w-4 mr-2" /> Xem trước
        </Button>
        <Button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="gap-1 h-10 rounded-3xl px-6 bg-primary shadow-xl shadow-primary/20 font-bold text-primary-foreground hover:bg-primary/90"
        >
          <Save className="h-4 w-4 mr-2" />
          {isSubmitting ? "Đang xử lý..." : "Tạo Khóa Học"}
        </Button>
      </div>
    </div>
  )
}
