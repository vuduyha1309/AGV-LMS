"Use Client"

import { Eye, X } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"
import { LessonType } from "@prisma/client"
import { Button } from "src/app/components/ui/button"
import { Checkbox } from "src/app/components/ui/checkbox"
import { Input } from "src/app/components/ui/input"
import { Label } from "src/app/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "src/app/components/ui/select"
import { Textarea } from "src/app/components/ui/textarea"
import { LESSON_TYPE_OPTIONS } from "src/lib/constants"

interface LessonFormProps {
  onCancel: () => void
  onSave: () => void
}

// eslint-disable-next-line max-lines-per-function
export function LessonForm({ onCancel, onSave }: LessonFormProps) {
  const [type, setType] = useState<LessonType>(LessonType.VIDEO)

  return (
    <div className="bg-card border border-border rounded-3xl p-6 space-y-6 animate-in fade-in zoom-in-95 duration-200 shadow-sm">
      {/* Header Form */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-black tracking-tight">Tạo Bài Học Mới</h3>
          <p className="text-sm text-muted-foreground font-medium">
            Thiết kế nội dung bài học cho khóa học của bạn
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onCancel}
          className="hover:bg-muted rounded-full"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>

      <div className="space-y-5">
        {/* Title Input */}
        <div className="space-y-2">
          <Label className="text-xs font-bold text-muted-foreground uppercase">
            Tiêu đề bài học *
          </Label>
          <Input
            placeholder="Nhập tiêu đề bài học"
            className="h-11 bg-input/30 border-input rounded-2xl focus-visible:ring-primary"
          />
        </div>

        {/* Type Selector */}
        <div className="space-y-2">
          <Label className="text-xs font-bold text-muted-foreground uppercase">Loại bài học</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(LESSON_TYPE_OPTIONS).map(([key, value]) => {
              const isActive = type === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setType(key as LessonType)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all",
                    isActive
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                  )}
                >
                  <value.icon
                    className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")}
                  />
                  <span className="text-sm font-bold">{value.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Fields */}
        <div className="space-y-4">
          {type === "VIDEO" && (
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">
                URL Video *
              </Label>
              <Input
                placeholder="https://youtube.com/watch?v=..."
                className="h-11 bg-input/30 border-input rounded-2xl"
              />
            </div>
          )}

          {type === "TEXT" && (
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">
                Nội dung bài học *
              </Label>
              <Textarea
                placeholder="Nhập nội dung bài học (có thể dùng Markdown)"
                className="min-h-[150px] bg-input/30 border-input rounded-2xl resize-none"
              />
            </div>
          )}

          {(type === "QUIZ" || type === "ASSIGNMENT") && (
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">
                {type === "QUIZ" ? "Chọn bài kiểm tra *" : "Chọn bài tập *"}
              </Label>
              <Select>
                <SelectTrigger className="h-11 bg-input/30 border-input rounded-2xl">
                  <SelectValue placeholder="Chọn từ thư viện" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Bài kiểm tra số 1</SelectItem>
                  <SelectItem value="2">Bài tập cuối khóa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Duration */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-muted-foreground uppercase">
              Thời lượng *
            </Label>
            <Input
              placeholder="VD: 45 min, 1 hour"
              className="h-11 bg-input/30 border-input rounded-2xl"
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-center space-x-2 pt-1">
            <Checkbox
              id="is-free"
              className="rounded-md border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <label
              htmlFor="is-free"
              className="text-sm font-medium text-muted-foreground leading-none cursor-pointer"
            >
              Đánh dấu hoàn thành (Học thử)
            </label>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-2">
        <Button
          variant="outline"
          className="rounded-xl border-border text-muted-foreground hover:text-foreground"
        >
          <Eye className="w-4 h-4 mr-2" /> Xem preview
        </Button>
        <div className="flex gap-3">
          <Button
            variant="ghost"
            onClick={onCancel}
            className="rounded-xl hover:bg-muted font-bold text-muted-foreground"
          >
            Hủy
          </Button>
          <Button
            onClick={onSave}
            className="rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:bg-primary/90"
          >
            Tạo bài học
          </Button>
        </div>
      </div>
    </div>
  )
}
