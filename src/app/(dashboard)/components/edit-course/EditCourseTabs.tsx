"use client"

import { BasicInfoTab } from "@/app/(dashboard)/components/course-form/BasicInfoTab"
import CourseFormTabsList from "@/app/(dashboard)/components/course-form/CourseTabsList"
import { AtomicCurriculumProvider } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { CurriculumTab } from "@/app/(dashboard)/components/course-form/curriculum/CurriculumTab"
import { SettingsTab } from "@/app/(dashboard)/components/course-form/settings/SettingsTab"
import { useEditCourseData } from "@/app/(dashboard)/components/edit-course/context/edit-course.context"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { CREATE_COURSE_CONSTANTS, FORM_MODE } from "@/lib/constants"
import { useParams } from "next/navigation"

export function EditCourseTabs() {
  const params = useParams()
  const courseId = params.courseId as string
  const { form, initialModules, refetch } = useEditCourseData()

  return (
    <Tabs
      defaultValue={CREATE_COURSE_CONSTANTS.TABS.BASIC.VALUE}
      className="w-full space-y-8 mt-8 gap-2"
    >
      <CourseFormTabsList />

      {/* Tab Basic */}
      <TabsContent
        value={CREATE_COURSE_CONSTANTS.TABS.BASIC.VALUE}
        className="outline-none animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        <BasicInfoTab form={form} mode={FORM_MODE.EDIT} />
      </TabsContent>

      {/* Tab Curriculum */}
      <TabsContent
        value={CREATE_COURSE_CONSTANTS.TABS.CURRICULUM.VALUE}
        className="outline-none animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        <AtomicCurriculumProvider
          courseId={courseId}
          initialModules={initialModules}
          onMutationSuccess={refetch}
        >
          <CurriculumTab />
        </AtomicCurriculumProvider>
      </TabsContent>

      {/* Tab Settings */}
      <TabsContent
        value={CREATE_COURSE_CONSTANTS.TABS.SETTINGS.VALUE}
        className="outline-none animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        <SettingsTab form={form} />
      </TabsContent>
    </Tabs>
  )
}
