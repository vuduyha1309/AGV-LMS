"use client"

import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { Button } from "@/components/ui/button"
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ARRAY_LENGTH, CURRICULUM_LABELS } from "@/lib/constants"
import { Loader2, Plus } from "lucide-react"

export function CurriculumHeader() {
  const { modules, addModule, isLoading } = useAtomicCurriculumContext()
  const hasModules = modules.length > ARRAY_LENGTH.EMPTY

  return (
    <CardHeader className="gap-4 bg-muted/30 border-b p-6 md:p-8 flex-row items-center justify-between space-y-0 backdrop-blur-md">
      <div>
        <CardTitle className="font-bold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          {CURRICULUM_LABELS.TAB_TITLE}
        </CardTitle>
        <CardDescription className="text-sm font-medium text-muted-foreground/80">
          {CURRICULUM_LABELS.TAB_DESCRIPTION}
        </CardDescription>
      </div>
      {hasModules && (
        <Button
          variant="outline"
          type="button"
          onClick={addModule}
          disabled={isLoading}
          className="h-12 rounded-2xl px-6 border-2 border-dashed border-primary/40 text-primary font-black text-[11px] uppercase tracking-[0.2em] gap-2 hover:bg-primary/10 hover:border-primary transition-all duration-300"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          {CURRICULUM_LABELS.ADD_MODULE}
        </Button>
      )}
    </CardHeader>
  )
}
