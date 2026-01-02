"use client"

import { LayoutGrid, Plus } from "lucide-react"
import { ModuleItem } from "src/app/(dashboard)/components/curriculum/ModuleItem"
import { ModuleData } from "src/app/(dashboard)/data/schema/create-course.schema"
import { Button } from "src/app/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "src/app/components/ui/card"
interface CurriculumTabProps {
  modules: ModuleData[]
  onAddModule: () => void
  onDeleteModule: (id: string) => void
}
export function CurriculumTab({ modules, onAddModule, onDeleteModule }: CurriculumTabProps) {
  return (
    <Card className="ring-foreground/10 bg-card text-card-foreground gap-6 py-6 text-sm flex flex-col border-border shadow-xl shadow-primary/20 rounded-3xl overflow-hidden">
      {/* Curriculum Header */}
      <CardHeader className="gap-2 rounded-t-xl bg-muted/30 border-b p-8 flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="font-medium text-xl">Cấu Trúc Nội Dung</CardTitle>
          <CardDescription className="text-muted-foreground font-medium">
            Tổ chức chương trình học bằng cách thêm mô-đun và bài học.
          </CardDescription>
        </div>
        {modules.length > 0 && (
          <Button
            variant="outline"
            type="button"
            onClick={onAddModule}
            className="h-10 rounded-xl px-5 border-dashed border-primary text-primary font-black text-[10px] uppercase tracking-widest gap-2 hover:text-foreground hover:bg-background"
          >
            <Plus className="w-4 h-4" /> Mô-đun Mới
          </Button>
        )}
      </CardHeader>

      {/* Content Area */}
      <CardContent className="p-8 space-y-8">
        {modules.length > 0 ? (
          <div className="grid gap-8 animate-in fade-in zoom-in-95 duration-300">
            {modules.map((module) => (
              <ModuleItem
                key={module.id}
                module={module}
                onDelete={() => onDeleteModule(module.id)}
              />
            ))}
          </div>
        ) : (
          /* Empty State  */
          <div className="text-center py-12 border-2 border-dashed rounded-2xl border-border bg-popover">
            {/* Icon Grid */}
            <div className="space-y-4">
              <div className="h-16 w-16 bg-sidebar-border rounded-full flex items-center justify-center mx-auto">
                <LayoutGrid className="w-8 h-8 text-primary" />
              </div>

              {/* Text Content */}
              <h3 className="font-bold text-xl text-foreground">
                Bắt Đầu Xây Dựng Chương Trình Học
              </h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                Sau khi tạo khóa học, bạn sẽ có thể thêm mô-đun và bài học để cấu trúc nội dung của
                mình.
              </p>

              <Button
                type="button"
                variant="default"
                className="rounded-full text-[13px]"
                onClick={onAddModule}
              >
                Hoàn Thành Thông Tin Cơ Bản Trước
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
