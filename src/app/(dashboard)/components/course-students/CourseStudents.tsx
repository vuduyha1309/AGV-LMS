"use client"

import { CourseStudentsHeader } from "@/app/(dashboard)/components/course-students/CourseStudentsHeader"
import { CourseStudentsList } from "@/app/(dashboard)/components/course-students/CourseStudentsList"
import { CourseStudentsModal } from "@/app/(dashboard)/components/course-students/CourseStudentsModal"
import { CourseStudentsStats } from "@/app/(dashboard)/components/course-students/CourseStudentsStats"
import { CourseStudentsToolbar } from "@/app/(dashboard)/components/course-students/CourseStudentsToolbar"
import { CourseStudentsProvider } from "@/app/(dashboard)/components/course-students/context/course-students.context"

export const CourseStudents = {
  Root: CourseStudentsProvider,
  Header: CourseStudentsHeader,
  Stats: CourseStudentsStats,
  Toolbar: CourseStudentsToolbar,
  List: CourseStudentsList,
  Modal: CourseStudentsModal,
}
