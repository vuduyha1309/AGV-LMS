"use client"

import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ARRAY_LENGTH } from "@/lib/constants"
import { COURSE_LIST_LABELS } from "@/lib/constants/course-list.constants"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"
import { createContext, useContext } from "react"

// --- Types & Context ---

interface CourseListState<TStatus, TCourse> {
  search: string
  status: TStatus
  courses: TCourse[]
  isLoading: boolean
}

interface CourseListActions<TStatus> {
  setSearch: (value: string) => void
  setStatus: (status: TStatus) => void
}

interface CourseListContextValue<TStatus, TCourse> {
  state: CourseListState<TStatus, TCourse>
  actions: CourseListActions<TStatus>
}

const CourseListContext = createContext<CourseListContextValue<unknown, unknown> | null>(null)

export function useCourseListContext<TStatus, TCourse>() {
  const context = useContext(CourseListContext)
  if (!context) {
    throw new Error("CourseList components must be used within a CourseList.Provider")
  }
  return context as unknown as CourseListContextValue<TStatus, TCourse>
}

// --- Provider ---

interface CourseListProviderProps<TStatus, TCourse> {
  children: React.ReactNode
  state: CourseListState<TStatus, TCourse>
  actions: CourseListActions<TStatus>
}

function CourseListProvider<TStatus, TCourse>({
  children,
  state,
  actions,
}: CourseListProviderProps<TStatus, TCourse>) {
  return (
    <CourseListContext.Provider
      value={{ state, actions } as unknown as CourseListContextValue<unknown, unknown>}
    >
      {children}
    </CourseListContext.Provider>
  )
}

// --- Components ---

function CourseListSearch({ placeholder = "Search..." }: { placeholder?: string }) {
  const {
    state: { search },
    actions: { setSearch },
  } = useCourseListContext()

  return (
    <div className="relative flex-1 max-w-sm">
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        value={search}
        placeholder={placeholder}
        className="pl-9 h-10 bg-input/30 rounded-3xl"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}

function CourseListFilter<TStatus>({
  options,
  className,
}: {
  options: Record<string, string>
  className?: string
}) {
  const {
    state: { status },
    actions: { setStatus },
  } = useCourseListContext<TStatus, unknown>()

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {Object.entries(options).map(([key, label]) => (
        <Badge
          key={key}
          variant="outline"
          className={cn(
            "h-8 cursor-pointer hover:bg-muted bg-input/30 transition-colors",
            status === key ? "text-foreground border-primary" : "text-muted-foreground"
          )}
          onClick={() => setStatus(key as TStatus)}
        >
          {label}
        </Badge>
      ))}
    </div>
  )
}

function CourseListToolbar({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col md:flex-row md:items-center gap-4">{children}</div>
}

function CourseListGrid<TCourse extends { id: string | number }>({
  renderItem,
  className,
}: {
  renderItem: (course: TCourse) => React.ReactNode
  className?: string
}) {
  const {
    state: { courses, isLoading },
  } = useCourseListContext<unknown, TCourse>()

  if (isLoading) return <DashboardLoading />

  if (courses.length === ARRAY_LENGTH.EMPTY) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground animate-in fade-in duration-500">
        <div className="bg-muted/50 p-4 rounded-full mb-4">
          <Search className="h-8 w-8 opacity-50" />
        </div>
        <h3 className="text-lg font-semibold mb-1">{COURSE_LIST_LABELS.NO_COURSES_MESSAGE}</h3>
      </div>
    )
  }

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6", className)}>
      {courses.map((course) => {
        return (
          <div key={course.id} style={{ contentVisibility: "auto" }}>
            {renderItem(course)}
          </div>
        )
      })}
    </div>
  )
}

// --- Exports ---

export const CourseList = {
  Provider: CourseListProvider,
  Toolbar: CourseListToolbar,
  Search: CourseListSearch,
  Filter: CourseListFilter,
  Grid: CourseListGrid,
}
