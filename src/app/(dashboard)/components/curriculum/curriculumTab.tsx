"Use Client"

import { BookOpen, Plus } from "lucide-react"
import { useState } from "react"
import { ModuleItem } from "src/app/(dashboard)/components/curriculum/moduleItem"
import { Button } from "src/app/components/ui/button"

export function CurriculumTab() {
  const [hasModules, setHasModules] = useState(false)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Actions */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h3 className="text-2xl font-black tracking-tight text-foreground">Cấu Trúc Nội Dung</h3>
          <p className="text-sm text-muted-foreground font-medium mt-1">
            Tổ chức chương trình học bằng cách kéo thả.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setHasModules(true)}
          className="h-11 rounded-xl px-6 border-dashed border-primary text-primary font-black text-[10px] uppercase tracking-widest gap-2 hover:bg-primary/5 bg-transparent"
        >
          <Plus className="w-4 h-4" /> Mô-đun Mới
        </Button>
      </div>

      {/* Content Area */}
      <div className="space-y-6">
        {hasModules ? (
          <div className="grid gap-6">
            <ModuleItem />
            {/* Logic map module list ở đây */}
          </div>
        ) : (
          /* Empty State - Chuẩn design token */
          <div className="p-20 text-center border-2 border-dashed border-border rounded-3xl bg-muted/20 flex flex-col items-center justify-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-background border border-border flex items-center justify-center shadow-sm">
              <BookOpen className="w-8 h-8 text-muted-foreground/50" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-foreground text-lg">Chưa có mô-đun nào</h4>
              <p className="text-muted-foreground text-sm font-medium">
                Bắt đầu xây dựng khóa học bằng cách nhấn Mo-đun Mới
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
