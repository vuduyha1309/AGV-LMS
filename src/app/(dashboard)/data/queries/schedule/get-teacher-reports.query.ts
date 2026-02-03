import {
  AssignmentDataJson,
  ProgressSummaryJson,
  TeacherReportItem,
} from "@/lib/types/report.types"
import { ReportFilterType } from "@/lib/types/scheduler.types"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"
import { z } from "zod"

import { DEFAULT_FILTER_TYPE, REPORT_FILTER_VALUES } from "@/lib/constants/schedule.constants"
import { calculateReportDateRange } from "@/lib/helpers/schedule.helper"

const GetTeacherReportsSchema = z.object({
  date: z.date(),
  type: z.enum(REPORT_FILTER_VALUES).default(DEFAULT_FILTER_TYPE),
})

export default resolver.pipe(
  resolver.authorize(UserRole.TEACHER),
  resolver.zod(GetTeacherReportsSchema),
  async ({ date, type }, ctx): Promise<TeacherReportItem[]> => {
    const teacherId = ctx.session.userId

    const { fromDate, toDate } = calculateReportDateRange(date, type as ReportFilterType)

    const reports = await db.dailyReport.findMany({
      where: {
        date: { gte: fromDate, lte: toDate },
        student: {
          enrollments: {
            some: {
              course: { teacherId: teacherId },
            },
          },
        },
      },
      include: {
        student: {
          select: { id: true, name: true, email: true, image: true },
        },
      },
      orderBy: { date: "desc" },
    })

    return reports.map((report) => {
      let progressObj: ProgressSummaryJson = { items: [], scheduled: 0 }
      let assignmentObj: AssignmentDataJson = { submitted: [], graded: [] }

      // 1. Parse Progress JSON
      try {
        const rawProgress = report.progressSummary
        if (typeof rawProgress === "string") {
          const parsed = JSON.parse(rawProgress)
          if (parsed && Array.isArray(parsed.items)) {
            progressObj = parsed
          }
        } else if (typeof rawProgress === "object" && rawProgress !== null) {
          const casted = rawProgress as unknown as ProgressSummaryJson
          if (Array.isArray(casted.items)) {
            progressObj = casted
          }
        }
      } catch (e) {
        console.warn(`Skipped corrupted Progress JSON in Report ID: ${report.id}`)
      }

      // 2. Parse Assignment JSON
      try {
        const rawAssign = report.assignmentData
        if (typeof rawAssign === "string") {
          const parsed = JSON.parse(rawAssign)
          if (parsed && (Array.isArray(parsed.submitted) || Array.isArray(parsed.graded))) {
            assignmentObj = {
              submitted: Array.isArray(parsed.submitted) ? parsed.submitted : [],
              graded: Array.isArray(parsed.graded) ? parsed.graded : [],
            }
          }
        } else if (typeof rawAssign === "object" && rawAssign !== null) {
          const casted = rawAssign as unknown as AssignmentDataJson
          assignmentObj = {
            submitted: Array.isArray(casted.submitted) ? casted.submitted : [],
            graded: Array.isArray(casted.graded) ? casted.graded : [],
          }
        }
      } catch (e) {
        console.warn(`Skipped corrupted Assignment JSON in Report ID: ${report.id}`)
      }

      // 3. Filter data relevant to this teacher & FIX LINKS

      const myCompletedLessons = (progressObj.items || [])
        .filter((item) => item.teacherId === teacherId)
        .map((item) => ({
          ...item,
          link: item.link ? item.link.replace("/student/", "/teacher/") : undefined,
        }))

      const mySubmitted = (assignmentObj.submitted || [])
        .filter((item) => item.teacherId === teacherId)
        .map((item) => ({
          ...item,

          link: `/teacher/assignments/${item.id}`,
        }))

      const myGraded = (assignmentObj.graded || [])
        .filter((item) => item.teacherId === teacherId)
        .map((item) => ({
          ...item,

          link: `/teacher/assignments/${item.id}`,
        }))

      return {
        id: report.id,
        student: report.student,
        createdAt: report.createdAt,
        completedLessons: myCompletedLessons,
        submittedAssignments: mySubmitted,
        gradedAssignments: myGraded,
        scheduledCount: progressObj.scheduled || 0,
        note: report.note,
      }
    })
  }
)
