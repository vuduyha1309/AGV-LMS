import {
  AssignmentResult,
  EnrollmentData,
  EnrollmentResult,
  ModuleData,
  ModuleProgressResult,
} from "@/lib/types/learning.types"

export const calculateModuleProgress = (module: ModuleData): ModuleProgressResult => {
  const totalLessons = module.lessons.length

  const completedLessons = module.lessons.filter(
    (l) => l.userProgress.length > 0 && l.userProgress[0]?.isCompleted
  ).length

  return {
    id: module.id,
    title: module.title,
    totalLessons,
    completedLessons,
    isCompleted: totalLessons > 0 && completedLessons === totalLessons,
    progress: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
  }
}

export const extractAssignmentsFromModule = (module: ModuleData): AssignmentResult[] => {
  const assignments: AssignmentResult[] = []

  module.lessons.forEach((lesson) => {
    if (lesson.assignment) {
      const submission =
        lesson.assignment.submissions.length > 0 ? lesson.assignment.submissions[0] : null

      assignments.push({
        id: lesson.assignment.id,
        title: lesson.assignment.title ?? "",
        maxScore: lesson.assignment.maxScore,
        deadline: null,
        score: submission?.score || null,
        status: submission?.status || "PENDING",
        feedback: submission?.feedback || null,
        submittedAt: submission?.submittedAt || null,
      })
    }
  })

  return assignments
}

export const processEnrollmentData = (enrollment: EnrollmentData): EnrollmentResult => {
  const course = enrollment.course
  let courseTotalLessons = 0
  let courseCompletedLessons = 0
  let allAssignments: AssignmentResult[] = []

  const modules = course.modules.map((module) => {
    const moduleStats = calculateModuleProgress(module)

    courseTotalLessons += moduleStats.totalLessons
    courseCompletedLessons += moduleStats.completedLessons

    const moduleAssignments = extractAssignmentsFromModule(module)
    allAssignments = [...allAssignments, ...moduleAssignments]

    return moduleStats
  })

  const calculatedTotalProgress =
    courseTotalLessons > 0 ? Math.round((courseCompletedLessons / courseTotalLessons) * 100) : 0

  return {
    id: course.id,
    title: course.title,
    enrollmentDate: enrollment.enrollmentDate,
    lastActiveAt: enrollment.lastActiveAt,
    totalProgress: calculatedTotalProgress,
    modules,
    assignments: allAssignments,
    stats: {
      totalModules: modules.length,
      completedModules: modules.filter((m) => m.progress === 100).length,
      avgScore: 0,
    },
  }
}
