"use client"

import { useMutation } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { Eye, Save } from "lucide-react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

// UI Imports
import { BasicInfoTab } from "@/app/(dashboard)/components/course-form/BasicInfoTab"
import CourseFormTabsList from "@/app/(dashboard)/components/course-form/CourseFormTabsList"
import { CurriculumTab } from "@/app/(dashboard)/components/course-form/curriculum/CurriculumTab"
import { SettingsTab } from "@/app/(dashboard)/components/course-form/settings/SettingsTab"
import createCourse from "@/app/(dashboard)/data/mutations/create-course.mutation"
import { CreateCourseInput, CreateCourseSchema } from "@/app/(dashboard)/data/schema"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { Form } from "@/app/components/ui/form"
import { Tabs, TabsContent } from "@/app/components/ui/tabs"
import { useCurriculum } from "@/app/hooks/useCurriculum"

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
          <PageHeader
            title="Tạo Khóa Học Mới"
            description="Thiết kế hành trình giáo dục của bạn từ đầu"
            showBackButton
            secondaryAction={{
              label: "Xem trước",
              icon: <Eye className="h-4 w-4 mr-2" />,
              variant: "outline",
            }}
            primaryAction={{
              label: isSubmitting ? "Đang xử lý..." : "Tạo Khóa Học",
              icon: <Save className="h-4 w-4 mr-2" />,
              onClick: form.handleSubmit(onSubmit),
              disabled: isSubmitting,
            }}
          />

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
            <TabsContent
              value="settings"
              className="outline-none animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <SettingsTab form={form} />
            </TabsContent>
          </Tabs>
        </form>
      </Form>
    </div>
  )
}
