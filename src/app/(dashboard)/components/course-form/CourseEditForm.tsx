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
import { useEditCourseForm } from "@/app/hooks/course"
import { COURSE_EDIT_LABELS, FORM_MODE } from "@/lib/constants"

interface CourseEditFormContentProps {
  courseId: string
}

function CourseEditFormContent({ courseId }: CourseEditFormContentProps) {
  const { form, isSubmitting, isLoading, courseName, onSubmit } = useEditCourseForm(courseId)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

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
            title={COURSE_EDIT_LABELS.PAGE_TITLE}
            description={`${COURSE_EDIT_LABELS.ACTIVE_PROJECT} ${courseName}`}
            showBackButton
            secondaryAction={{
              label: COURSE_EDIT_LABELS.PREVIEW_BUTTON,
              icon: <Eye className="h-4 w-4 mr-2" />,
              variant: "outline",
            }}
            primaryAction={{
              label: isSubmitting
                ? COURSE_EDIT_LABELS.SAVING_BUTTON
                : COURSE_EDIT_LABELS.PUBLISH_BUTTON,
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
              <BasicInfoTab form={form} mode={FORM_MODE.EDIT} />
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

interface CourseEditFormProps {
  courseId: string
}

export function CourseEditForm({ courseId }: CourseEditFormProps) {
  return (
    <CurriculumProvider>
      <CourseEditFormContent courseId={courseId} />
    </CurriculumProvider>
  )
}
