"Use Client"

import {
  ArrowDown,
  ArrowUp,
  FileText,
  HelpCircle,
  PenTool,
  Plus,
  Trash2,
  Video,
} from "lucide-react"
import { useState } from "react"
import { LessonForm } from "src/app/(dashboard)/components/curriculum/lessonForm"
import { Button } from "src/app/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "src/app/components/ui/dropdown-menu"
import { Input } from "src/app/components/ui/input"

export function ModuleItem() {
  const [isAddingLesson, setIsAddingLesson] = useState(false)

  return (
    <div className="group flex flex-col bg-card border border-border rounded-3xl shadow-sm overflow-hidden transition-all hover:border-primary/30 hover:shadow-md">
      {/* --- Module Header --- */}
      <div className="bg-muted/30 px-6 py-5 flex items-center justify-between border-b border-border group-hover:bg-muted/50 transition-colors">
        <div className="flex items-center gap-4">
          {/* Drag Controls */}
          <div className="flex flex-col gap-0.5 text-muted-foreground/40">
            <button className="hover:text-primary transition-colors">
              <ArrowUp className="w-4 h-4" />
            </button>
            <button className="hover:text-primary transition-colors">
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">
              Module 01
            </span>
            <Input
              defaultValue="Tiêu đề mô-đun mới"
              className="border-none bg-transparent p-0 h-auto font-black text-xl text-foreground focus-visible:ring-0 px-0 shadow-none hover:bg-background/50 rounded-lg -ml-2 pl-2 transition-colors w-[300px]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* --- Module Content --- */}
      <div className="p-1">
        {isAddingLesson ? (
          <div className="p-4 bg-muted/10">
            <LessonForm
              onCancel={() => setIsAddingLesson(false)}
              onSave={() => setIsAddingLesson(false)}
            />
          </div>
        ) : (
          <div className="divide-y divide-border">
            {/* Empty Lesson State */}
            <div className="px-10 py-8 text-center text-sm font-medium text-muted-foreground/60 italic">
              Chưa có bài học nào trong mô-đun này
            </div>

            {/* Add Lesson Action Bar */}
            <div className="px-10 py-4 bg-muted/10 border-t border-border/50">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-9 rounded-xl gap-2 border-dashed border-primary/30 text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 font-bold text-[11px] uppercase tracking-wider px-4 bg-transparent"
                  >
                    <Plus className="w-3.5 h-3.5" /> Thêm bài học
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-52 rounded-2xl p-1.5 shadow-xl border-border bg-popover"
                >
                  <DropdownMenuItem
                    onClick={() => setIsAddingLesson(true)}
                    className="rounded-xl gap-3 py-2.5 px-3 cursor-pointer focus:bg-primary/10 focus:text-primary font-medium"
                  >
                    <Video className="w-4 h-4" /> Video bài học
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setIsAddingLesson(true)}
                    className="rounded-xl gap-3 py-2.5 px-3 cursor-pointer focus:bg-primary/10 focus:text-primary font-medium"
                  >
                    <FileText className="w-4 h-4" /> Tài liệu học
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setIsAddingLesson(true)}
                    className="rounded-xl gap-3 py-2.5 px-3 cursor-pointer focus:bg-primary/10 focus:text-primary font-medium"
                  >
                    <HelpCircle className="w-4 h-4" /> Bài kiểm tra
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setIsAddingLesson(true)}
                    className="rounded-xl gap-3 py-2.5 px-3 cursor-pointer focus:bg-primary/10 focus:text-primary font-medium"
                  >
                    <PenTool className="w-4 h-4" /> Bài tập
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
