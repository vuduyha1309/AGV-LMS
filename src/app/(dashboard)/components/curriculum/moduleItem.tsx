"use client"

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import { LessonForm } from "src/app/(dashboard)/components/curriculum/LessonForm"
import { LessonItem } from "src/app/(dashboard)/components/curriculum/LessonItem"
import { ModuleData } from "src/app/(dashboard)/data/schema/create-course.schema"
import { Button } from "src/app/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "src/app/components/ui/dropdown-menu"
import { Input } from "src/app/components/ui/input"
import { LESSON_TYPE_OPTIONS } from "src/lib/constants"

interface ModuleItemProps {
  module: ModuleData
  onDelete?: () => void
}

function AddLessonButton({ onAdd }: { onAdd: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-9 w-full sm:w-auto rounded-full bg-input/30 gap-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 font-bold text-[11px] uppercase tracking-wider px-5"
        >
          <Plus className="w-3.5 h-3.5" /> Thêm bài học
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-56 rounded-2xl p-1.5 shadow-xl border-border bg-foreground"
      >
        {Object.entries(LESSON_TYPE_OPTIONS).map(([key, option]) => (
          <DropdownMenuItem
            key={key}
            onClick={onAdd}
            className="gap-3 py-2.5 px-3 cursor-pointer text-input hover:bg-primary/10 hover:text-primary hover:border-primary rounded-xl font-medium"
          >
            <option.icon className="w-4 h-4" />
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ModuleItem({ module, onDelete }: ModuleItemProps) {
  const [isAddingLesson, setIsAddingLesson] = useState(false)

  return (
    <div className="group flex flex-col bg-card border border-border rounded-3xl shadow-sm overflow-hidden transition-all hover:border-primary/40 hover:shadow-md">
      {/* --- Module Header --- */}
      <div className="bg-card px-4 py-4 md:px-8 md:py-6 flex items-start md:items-center justify-between border-b border-border/60 gap-4">
        <div className="flex items-start md:items-center gap-3 md:gap-6 flex-1">
          {/* Drag Controls */}
          <div className="sm:flex flex-row gap-1 text-muted-foreground/20 group-hover:text-muted-foreground/50 transition-colors">
            <div>
              <button className="hover:text-primary">
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
            <div>
              <div>
                <button className="hover:text-primary">
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">
              MODULE {String(module.index).padStart(2, "0")}
            </span>
            <Input
              defaultValue={module.title}
              className="text-base md:text-lg font-bold border-none px-0 h-auto focus-visible:ring-0 shadow-none hover:bg-muted/30 rounded-lg transition-colors w-full"
            />
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="h-9 w-9 rounded-xl text-destructive/50 hover:text-destructive hover:bg-destructive/10 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
        >
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>

      {/* --- Module Content --- */}
      <div className="p-0 bg-background/50">
        {isAddingLesson ? (
          <div className="p-4 md:p-6 bg-muted/5">
            <LessonForm
              onCancel={() => setIsAddingLesson(false)}
              onSave={() => setIsAddingLesson(false)}
            />
          </div>
        ) : (
          <div className="flex flex-col">
            {/* Dynamic Lesson List */}
            {module.lessons.length > 0 ? (
              <div className="divide-y divide-border/40">
                {module.lessons.map((lesson) => (
                  <LessonItem
                    key={lesson.id}
                    title={lesson.title}
                    type={lesson.type}
                    duration={lesson.duration}
                  />
                ))}
              </div>
            ) : (
              <div className="py-8 md:py-12 text-center px-4">
                <span className="text-sm font-medium text-muted-foreground/50 italic">
                  Chưa có bài học nào trong mô-đun này
                </span>
              </div>
            )}

            {/* Footer */}
            <div className="px-4 py-4 md:px-8 md:pb-6 md:pt-4 border-t border-border/30 bg-background/30">
              <AddLessonButton onAdd={() => setIsAddingLesson(true)} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
