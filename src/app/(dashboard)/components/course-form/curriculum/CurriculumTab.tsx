"use client"

import { Curriculum } from "@/app/(dashboard)/components/course-form/curriculum/components/Curriculum"

export function CurriculumTab() {
  return (
    <Curriculum.Root>
      <Curriculum.Header />
      <Curriculum.Body />
    </Curriculum.Root>
  )
}
