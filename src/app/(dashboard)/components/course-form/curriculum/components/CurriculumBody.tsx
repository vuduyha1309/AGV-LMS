"use client"

import { AtomicModuleItem } from "@/app/(dashboard)/components/course-form/curriculum/AtomicModuleItem"
import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { ARRAY_LENGTH, CURRICULUM_LABELS } from "@/lib/constants"
import { LayoutGrid, Loader2, Plus } from "lucide-react"

export function CurriculumBody() {
  const { modules, addModule, isLoading } = useAtomicCurriculumContext()
  const hasModules = modules.length > ARRAY_LENGTH.EMPTY

  return (
    <CardContent className="p-6 md:p-8">
      {hasModules ? (
        <div className="grid gap-10 animate-in fade-in zoom-in-95 duration-500">
          {modules.map((module, index) => (
            <AtomicModuleItem
              key={module.id}
              module={module}
              isFirst={index === ARRAY_LENGTH.EMPTY}
              isLast={index === modules.length - 1}
            />
          ))}
        </div>
      ) : (
        /* Premium Empty State */
        <div className="text-center py-12 border-2 border-dashed rounded-2xl border-border bg-popover">
          <div className="space-y-4">
            <div className="h-16 w-16 bg-sidebar-border rounded-full flex items-center justify-center mx-auto">
              <LayoutGrid className="w-8 h-8 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-xl text-foreground">{CURRICULUM_LABELS.EMPTY_TITLE}</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                {CURRICULUM_LABELS.EMPTY_DESCRIPTION}
              </p>
            </div>
            <Button
              type="button"
              variant="default"
              className="rounded-full px-8 py-6 h-auto text-sm font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-95"
              onClick={addModule}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-3" />
                  {CURRICULUM_LABELS.CREATING}
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 mr-3" />
                  {CURRICULUM_LABELS.ADD_FIRST_MODULE}
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </CardContent>
  )
}
