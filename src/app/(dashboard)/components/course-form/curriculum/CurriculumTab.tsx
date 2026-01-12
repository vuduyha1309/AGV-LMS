"use client"

import { useCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/curriculum.context"
import { ModuleItem } from "@/app/(dashboard)/components/course-form/curriculum/ModuleItem"
import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { Button } from "@/app/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { ARRAY_LENGTH } from "@/lib/constants"
import { LayoutGrid, Plus } from "lucide-react"

export function CurriculumTab() {
  const { modules, addModule } = useCurriculumContext()
  const hasModules = modules.length > ARRAY_LENGTH.EMPTY

  return (
    <DashboardCard>
      {/* Curriculum Header */}
      <CardHeader className="gap-2 rounded-t-xl bg-muted/30 border-b p-8 flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="font-medium text-xl">Cấu Trúc Nội Dung</CardTitle>
          <CardDescription className="text-muted-foreground font-medium">
            Tổ chức chương trình học bằng cách thêm mô-đun và bài học.
          </CardDescription>
        </div>
        {hasModules && (
          <Button
            variant="outline"
            type="button"
            onClick={addModule}
            className="h-10 rounded-xl px-5 border-dashed border-primary text-primary font-black text-[10px] uppercase tracking-widest gap-2 hover:text-foreground hover:bg-background"
          >
            <Plus className="w-4 h-4" />
            Thêm Mô-đun
          </Button>
        )}
      </CardHeader>

      {/* Module List or Empty State */}
      <CardContent className="p-8 space-y-8">
        {hasModules ? (
          <div className="grid gap-8 animate-in fade-in zoom-in-95 duration-300">
            {modules.map((module, index) => (
              <ModuleItem
                key={module.id}
                module={module}
                isFirst={index === ARRAY_LENGTH.EMPTY}
                isLast={index === modules.length - 1}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12 border-2 border-dashed rounded-2xl border-border bg-popover">
            <div className="space-y-4">
              <div className="h-16 w-16 bg-sidebar-border rounded-full flex items-center justify-center mx-auto">
                <LayoutGrid className="w-8 h-8 text-primary" />
              </div>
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
                onClick={addModule}
              >
                Hoàn Thành Thông Tin Cơ Bản Trước
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </DashboardCard>
  )
}
