"use client"

import { AtomicModuleItem } from "@/app/(dashboard)/components/course-form/curriculum/AtomicModuleItem"
import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { Button } from "@/app/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { ARRAY_LENGTH, CURRICULUM_LABELS } from "@/lib/constants"
import { LayoutGrid, Loader2, Plus } from "lucide-react"

/**
 * CurriculumTab using atomic operations.
 * All module/lesson changes are persisted immediately to DB.
 */
export function CurriculumTab() {
  const { modules, addModule, isLoading } = useAtomicCurriculumContext()
  const hasModules = modules.length > ARRAY_LENGTH.EMPTY

  const handleAddModule = async () => {
    await addModule()
  }

  return (
    <DashboardCard>
      {/* Curriculum Header */}
      <CardHeader className="gap-2 rounded-t-xl bg-muted/30 border-b p-8 flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="font-medium text-xl">{CURRICULUM_LABELS.TAB_TITLE}</CardTitle>
          <CardDescription className="text-muted-foreground font-medium">
            {CURRICULUM_LABELS.TAB_DESCRIPTION}
          </CardDescription>
        </div>
        {hasModules && (
          <Button
            variant="outline"
            type="button"
            onClick={handleAddModule}
            disabled={isLoading}
            className="h-10 rounded-xl px-5 border-dashed border-primary text-primary font-black text-[10px] uppercase tracking-widest gap-2 hover:text-foreground hover:bg-background"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {CURRICULUM_LABELS.ADD_MODULE}
          </Button>
        )}
      </CardHeader>

      {/* Module List or Empty State */}
      <CardContent className="p-8 space-y-8">
        {hasModules ? (
          <div className="grid gap-8 animate-in fade-in zoom-in-95 duration-300">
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
          /* Empty State */
          <div className="text-center py-12 border-2 border-dashed rounded-2xl border-border bg-popover">
            <div className="space-y-4">
              <div className="h-16 w-16 bg-sidebar-border rounded-full flex items-center justify-center mx-auto">
                <LayoutGrid className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl text-foreground">{CURRICULUM_LABELS.EMPTY_TITLE}</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                {CURRICULUM_LABELS.EMPTY_DESCRIPTION}
              </p>
              <Button
                type="button"
                variant="default"
                className="rounded-full text-[13px]"
                onClick={handleAddModule}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    {CURRICULUM_LABELS.CREATING}
                  </>
                ) : (
                  CURRICULUM_LABELS.ADD_FIRST_MODULE
                )}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </DashboardCard>
  )
}
