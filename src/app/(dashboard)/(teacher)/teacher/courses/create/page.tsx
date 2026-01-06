import { CourseCreateForm } from "@/app/(dashboard)/components/course-form/CourseCreateForm"
import { CurriculumProvider } from "@/app/(dashboard)/components/course-form/curriculum/context/curriculum.context"

export default function CreateCoursePage() {
  return (
    <CurriculumProvider>
      <CourseCreateForm />
    </CurriculumProvider>
  )
}
