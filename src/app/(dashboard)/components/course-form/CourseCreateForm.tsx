"use client"

import { Eye, Save } from "lucide-react"

import { BasicInfoTab } from "@/app/(dashboard)/components/course-form/BasicInfoTab"
import CourseFormTabsList from "@/app/(dashboard)/components/course-form/CourseFormTabsList"
import { CurriculumProvider } from "@/app/(dashboard)/components/course-form/curriculum/context/curriculum.context"
import { CurriculumTab } from "@/app/(dashboard)/components/course-form/curriculum/CurriculumTab"
import { SettingsTab } from "@/app/(dashboard)/components/course-form/settings/SettingsTab"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { Form } from "@/app/components/ui/form"
import { Tabs, TabsContent } from "@/app/components/ui/tabs"
import { useCourseForm } from "@/app/hooks"

function CourseCreateFormContent() {
  const { form, isSubmitting, onSubmit } = useCourseForm()

  return (
    <div className="space-y-8 px-4 lg:px-6 pb-20">
      <Form {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            onSubmit()
          }}
        >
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
              type: "submit",
              disabled: isSubmitting,
            }}
          />

          {/* Main Tabs */}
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
              <CurriculumTab />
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

export function CourseCreateForm() {
  return (
    <CurriculumProvider>
      <CourseCreateFormContent />
    </CurriculumProvider>
  )
}
