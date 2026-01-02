"use client"

import { ChevronLeft, Eye } from "lucide-react"
import { useState } from "react"

import { LessonTypeSelector } from "@/app/(dashboard)/components/curriculum/LessonTypeSelector"
import { Button } from "@/app/components/ui/button"
import { Checkbox } from "@/app/components/ui/checkbox"
import { Input } from "@/app/components/ui/input"
import { Label } from "@/app/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select"
import { Textarea } from "@/app/components/ui/textarea"
import { LessonType } from "@prisma/client"

interface LessonFormProps {
  onCancel: () => void
  onSave: () => void
}

// eslint-disable-next-line max-lines-per-function
export function LessonForm({ onCancel, onSave }: LessonFormProps) {
  const [type, setType] = useState<LessonType>(LessonType.VIDEO)

  return (
    <div className="space-y-8 px-4 lg:px-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCancel}
          className="rounded-full size-9 hover:bg-muted text-muted-foreground"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-3xl font-black tracking-tight">Tạo Bài Học Mới</h2>
          <p className="text-sm text-muted-foreground font-medium mt-1">
            Thiết kế nội dung bài học cho khóa học của bạn
          </p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6">
          {/* Title */}
          <div className="space-y-4">
            <div className="space-y-4">
              <div>
                <Label className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Tiêu đề bài học *
                </Label>
                <Input placeholder="Nhập tiêu đề bài học" className="bg-input/30" />
              </div>

              {/* Type Selector */}
              <div>
                <Label className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Loại bài học
                </Label>
                <LessonTypeSelector value={type} onChange={setType} />
              </div>

              {/* Dynamic Fields */}

              {type === LessonType.VIDEO && (
                <div>
                  <Label className="text-xs font-bold text-muted-foreground uppercase">
                    URL Video *
                  </Label>
                  <Input placeholder="https://youtube.com/watch?v=..." className="bg-input/30" />
                </div>
              )}

              {type === LessonType.TEXT && (
                <div>
                  <Label className="text-xs font-bold text-muted-foreground uppercase">
                    Nội dung bài học *
                  </Label>
                  <Textarea
                    placeholder="Nhập nội dung bài học (có thể dùng Markdown)"
                    className="min-h-[150px] bg-input/30 border-input rounded-2xl resize-none"
                  />
                </div>
              )}

              {(type === LessonType.QUIZ || type === LessonType.ASSIGNMENT) && (
                <div>
                  <Label className="text-xs font-bold text-muted-foreground uppercase">
                    {type === LessonType.QUIZ ? "Chọn bài kiểm tra *" : "Chọn bài tập *"}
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
              <div>
                <Label className="text-xs font-bold text-muted-foreground uppercase">
                  Thời lượng *
                </Label>
                <Input placeholder="VD: 45 min, 1 hour" className="bg-input/30" />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center">
                <Checkbox
                  id="is-completed"
                  className="h-4 w-4 text-primary rounded border-primary"
                />
                <label
                  htmlFor="is-completed"
                  className="ml-2 block text-sm text-primary font-medium"
                >
                  Đánh dấu hoàn thành
                </label>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full h-8 px-3 bg-input/30 border-border hover:bg-input/50 gap-2 font-medium"
              >
                <Eye className="w-4 h-4" /> Xem preview
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-muted/50">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="h-9 rounded-full px-4 border-border bg-input/30 hover:bg-input/50 font-medium text-muted-foreground"
            >
              Hủy
            </Button>
            <Button
              type="button"
              onClick={onSave}
              className="h-9 rounded-full px-4 bg-primary text-primary-foreground hover:bg-primary/80 font-medium shadow-sm"
            >
              Tạo bài học
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
