"use client"

import { AddStudentModal } from "@/app/(dashboard)/components/course-students/AddStudentModal"
import { CourseStudentsHeader } from "@/app/(dashboard)/components/course-students/CourseStudentsHeader"
import { CourseStudentsStats } from "@/app/(dashboard)/components/course-students/CourseStudentsStats"
import { CourseStudentsTable } from "@/app/(dashboard)/components/course-students/CourseStudentsTable"
import { CourseStudentsToolbar } from "@/app/(dashboard)/components/course-students/CourseStudentsToolbar"
import { useCourseDetail, useCourseStudents } from "@/app/hooks/course"
import { useEnrollStudents } from "@/app/hooks/enrollment"
import { useParams } from "next/navigation"

export default function CourseStudentsPage() {
  const params = useParams()
  const courseId = params.courseId as string

  const { course, error } = useCourseDetail(courseId)

  const {
    students,
    stats,
    isLoading,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    refetch,
  } = useCourseStudents({ courseId })

  const {
    isOpen: isModalOpen,
    openModal,
    closeModal,
    searchTerm: modalSearchTerm,
    setSearchTerm: setModalSearchTerm,
    students: availableStudents,
    selectedIds,
    toggleSelect,
    isLoading: isLoadingAvailable,
    isEnrolling,
    handleEnroll,
    selectedCount,
  } = useEnrollStudents({ courseId, onSuccess: refetch })

  if (error) {
    throw error
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <CourseStudentsHeader
        courseName={course?.title ?? "Khóa học"}
        studentCount={stats.total}
        onAddStudent={openModal}
      />

      {/* Stats Cards */}
      <CourseStudentsStats stats={stats} />

      {/* Table with Toolbar */}
      <CourseStudentsTable
        students={students}
        isEmpty={isEmpty}
        isNotFound={isNotFound}
        toolbar={
          <CourseStudentsToolbar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        }
      />

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={isModalOpen}
        onClose={closeModal}
        students={availableStudents}
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
        searchTerm={modalSearchTerm}
        onSearchChange={setModalSearchTerm}
        isLoading={isLoadingAvailable}
        isEnrolling={isEnrolling}
        onEnroll={handleEnroll}
        selectedCount={selectedCount}
      />
    </div>
  )
}
