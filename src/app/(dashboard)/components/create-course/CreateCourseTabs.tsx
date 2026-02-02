import { BasicInfoTab } from "@/app/(dashboard)/components/course-form/BasicInfoTab"
import CourseFormTabsList from "@/app/(dashboard)/components/course-form/CourseTabsList"
import { AtomicCurriculumProvider } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { CurriculumTab } from "@/app/(dashboard)/components/course-form/curriculum/CurriculumTab"
import { SettingsTab } from "@/app/(dashboard)/components/course-form/settings/SettingsTab"
import { useCreateCourseData } from "@/app/(dashboard)/components/create-course/context/create-course.context"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { CREATE_COURSE_CONSTANTS } from "@/lib/constants/create-course.constants"

export function CreateCourseTabs() {
  const { form, courseId, initialModules, refetch } = useCreateCourseData()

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
        <BasicInfoTab form={form} />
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
