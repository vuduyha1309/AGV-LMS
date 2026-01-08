"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useStudentLearning } from "@/app/hooks/student/useStudentLearning"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { Button } from "@/app/components/ui/button"
import { AlertCircle, ArrowLeft } from "lucide-react"
import { StudentHeader } from "@/app/(dashboard)/components/learning-process/StudentHeader"
import { StudentProfileCard } from "@/app/(dashboard)/components/learning-process/StudentProfileCard"
import { ModuleList } from "@/app/(dashboard)/components/learning-process/ModuleList"
import { AssignmentList } from "@/app/(dashboard)/components/learning-process/AssignmentList"

const StudentDetailPage = () => {
  const { student, currentCourse, isNotFound, isEmpty } = useStudentLearning()
  if (isNotFound) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4 text-center">
        <div className="p-4 rounded-full bg-red-100">
          <AlertCircle className="h-10 w-10 text-red-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Không tìm thấy sinh viên</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
            Sinh viên này có thể không tồn tại hoặc dữ liệu đã bị xóa sau khi làm mới hệ thống.
          </p>
        </div>
        <Link href="/teacher/students">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách
          </Button>
        </Link>
      </div>
    )
  }

  if (isEmpty || !currentCourse || !student) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-muted-foreground">
        <p>Sinh viên này chưa đăng ký khóa học nào.</p>
        <Link href="/teacher/students" className="mt-4">
          <Button variant="ghost">Quay lại</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6 font-sans">
      <StudentHeader name={student.name || ""} course={currentCourse.title} />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-6 w-[400px] grid grid-cols-2">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="assignments">Bài tập</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-6">
              <StudentProfileCard student={student} stats={currentCourse.stats} />

              <div className="bg-card border rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold mb-2">Tiến độ tổng thể</h3>
                <div className="text-3xl font-bold text-primary mb-2">
                  {currentCourse.totalProgress}%
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${currentCourse.totalProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ModuleList modules={currentCourse.modules} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="assignments">
          <AssignmentList assignments={currentCourse.assignments} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-muted-foreground">
          Đang tải dữ liệu hồ sơ...
        </div>
      }
    >
      <StudentDetailPage />
    </Suspense>
  )
}
