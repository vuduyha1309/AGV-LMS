"use client"

import { Eye, Loader2, Save } from "lucide-react"

import { AutoSaveIndicator } from "@/app/(dashboard)/components/course-form/AutoSaveIndicator"
import { BasicInfoTab } from "@/app/(dashboard)/components/course-form/BasicInfoTab"
import CourseFormTabsList from "@/app/(dashboard)/components/course-form/CourseFormTabsList"
import { AtomicCurriculumProvider } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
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
  const {
    form,
    isSubmitting,
    isLoading,
    courseName,
    onSubmit,
    saveStatus,
    lastSavedAt,
    initialModules,
  } = useEditCourseForm(courseId)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Đang tải dữ liệu...</p>
        </div>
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
          {/* Header with Auto-save indicator */}
          <PageHeader
            title={COURSE_EDIT_LABELS.PAGE_TITLE}
            description={`${COURSE_EDIT_LABELS.ACTIVE_PROJECT} ${courseName}`}
            showBackButton
            rightContent={<AutoSaveIndicator status={saveStatus} lastSavedAt={lastSavedAt} />}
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
              <AtomicCurriculumProvider courseId={courseId} initialModules={initialModules}>
                <CurriculumTab />
              </AtomicCurriculumProvider>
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
  return <CourseEditFormContent courseId={courseId} />
}
