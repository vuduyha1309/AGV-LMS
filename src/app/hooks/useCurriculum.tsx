import { useCallback, useState } from "react"
import { ModuleData } from "src/app/(dashboard)/data/schema/create-course.schema"

export function useCurriculum() {
  const [modules, setModules] = useState<ModuleData[]>([])

  const addModule = useCallback(() => {
    const newModule: ModuleData = {
      id: crypto.randomUUID(),
      index: modules.length + 1,
      title: `Mô-đun Mới ${modules.length + 1}`,
      lessons: [],
    }
    setModules((prev) => [...prev, newModule])
  }, [modules.length])

  const deleteModule = useCallback((moduleId: string) => {
    setModules((prev) => prev.filter((m) => m.id !== moduleId))
  }, [])

  const updateModuleTitle = useCallback((moduleId: string, newTitle: string) => {
    setModules((prev) => prev.map((m) => (m.id === moduleId ? { ...m, title: newTitle } : m)))
  }, [])

  return {
    modules,
    addModule,
    deleteModule,
    updateModuleTitle,
    setModules,
  }
}
