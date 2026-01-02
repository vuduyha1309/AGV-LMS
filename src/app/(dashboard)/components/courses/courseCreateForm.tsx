"use client"

import { useMutation } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

// UI Imports
import { BasicInfoTab } from "src/app/(dashboard)/components/courses/BasicInfoTab"
import { FormHeader } from "src/app/(dashboard)/components/courses/CourseFormHeader"
import CourseFormTabsList from "src/app/(dashboard)/components/courses/CourseFormTabsList"
import { CurriculumTab } from "src/app/(dashboard)/components/curriculum/CurriculumTab"
import { CreateCourseInput, CreateCourseSchema } from "src/app/(dashboard)/data/schema"
import createCourse from "src/app/(dashboard)/mutations/createCourse"
import { Form } from "src/app/components/ui/form"
import { Tabs, TabsContent } from "src/app/components/ui/tabs"
import { useCurriculum } from "src/app/hooks/useCurriculum"

export function CourseCreateForm() {
  const router = useRouter()
  const [createCourseMutation, { isPending }] = useMutation(createCourse)
  const { modules, addModule, deleteModule } = useCurriculum()

  const form = useForm<CreateCourseInput>({
    resolver: zodResolver(CreateCourseSchema),
    defaultValues: {
      title: "",
      description: "",
      status: CourseStatus.DRAFT,
      level: CourseLevel.BEGINNER,
      categoryType: CategoryType.OTHER,
    },
  })

  async function onSubmit(values: CreateCourseInput) {
    try {
      const submissionData = {
        ...values,
        modules: modules,
      }
      await createCourseMutation(submissionData)
      toast.success("Tạo khóa học thành công!")
      router.push("/teacher/courses")
    } catch (error) {
      toast.error("Lỗi hệ thống.")
      console.error(error)
    }
  }

  const isSubmitting = isPending || form.formState.isSubmitting

  return (
    <div className="space-y-8 px-4 lg:px-6 pb-20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {/* Header */}
          <FormHeader isSubmitting={isSubmitting} onSubmit={form.handleSubmit(onSubmit)} />

          {/* Main Tabs Navigation */}
          <Tabs defaultValue="basic" className="w-full space-y-8 mt-8 gap-2">
            <CourseFormTabsList />

            {/* Tab Basic */}
            <TabsContent
              value="basic"
              className="outline-none animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <BasicInfoTab form={form} />
            </TabsContent>

            {/* Tab Curriculum */}
            <TabsContent
              value="curriculum"
              className="outline-none animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <CurriculumTab
                modules={modules}
                onAddModule={addModule}
                onDeleteModule={deleteModule}
              />
            </TabsContent>

            {/* Tab Settings */}
            <TabsContent value="settings">
              <div className="p-10 text-center text-muted-foreground">
                Cài đặt khóa học (Coming soon)
              </div>
            </TabsContent>
          </Tabs>
        </form>
      </Form>
    </div>
  )
}
