"use client"

import { AssignmentAttachmentsView } from "@/app/(dashboard)/components/assignment/detail/AssignmentAttachmentsView"
import { AssignmentBasicInfoView } from "@/app/(dashboard)/components/assignment/detail/AssignmentBasicInfoView"
import { AssignmentInstructionsView } from "@/app/(dashboard)/components/assignment/detail/AssignmentInstructionsView"
import { AssignmentRubricView } from "@/app/(dashboard)/components/assignment/detail/AssignmentRubricView"
import { StudentAssignmentQuestionsCard } from "@/app/(dashboard)/components/assignment/detail/StudentAssignmentQuestionsCard"
import { StudentAssignmentReviewCard } from "@/app/(dashboard)/components/assignment/detail/StudentAssignmentReviewCard"
import { TeacherAssignmentQuestionsCard } from "@/app/(dashboard)/components/assignment/detail/TeacherAssignmentQuestionsCard"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list"
import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { StudentSubmissionAnswer } from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { CREATE_ASSIGNMENT_TABS, CREATE_ASSIGNMENT_TABS_ARRAY } from "@/lib/constants"
import { SubmissionStatus } from "@prisma/client"
import { useState } from "react"

type AssignmentInfoCardProps = Partial<
  Pick<
    AssignmentDetail,
    | "assignmentName"
    | "instructions"
    | "duration"
    | "description"
    | "maxScore"
    | "assignmentStatus"
    | "canSubmitLate"
    | "shouldShuffleQuestions"
    | "rubric"
    | "questions"
    | "tags"
    | "attachments"
  >
> & {
  assignmentName: string
  onEdit?: () => void
  courseName?: string | null
  submissionStatus?: SubmissionStatus | null
  hideRubric?: boolean
  isStudent?: boolean
  canDoAssignment?: boolean
  answers?: { questionId: string; answer: unknown }[]
  onAnswersChange?: (answers: { questionId: string; answer: unknown }[]) => void
  onFilesChange?: (files: { questionId: string; files: File[] }[]) => void
  submittedAnswers?: StudentSubmissionAnswer[]
  questionsCardRef?: React.Ref<HTMLDivElement>
  submissionId?: string
  assignmentId?: string
}

export function AssignmentInfoCard({
  assignmentName,
  instructions,
  duration,
  description,
  maxScore,
  assignmentStatus,
  canSubmitLate,
  shouldShuffleQuestions,
  rubric,
  tags,
  attachments,
  questions = [],
  onEdit,
  hideRubric,
  isStudent,
  canDoAssignment,
  answers,
  onAnswersChange,
  onFilesChange,
  submittedAnswers,
  questionsCardRef,
  submissionId,
  assignmentId,
}: AssignmentInfoCardProps) {
  const [activeTab, setActiveTab] = useState(CREATE_ASSIGNMENT_TABS.QUESTION)
  const tabsArray = CREATE_ASSIGNMENT_TABS_ARRAY

  return (
    <>
      <AssignmentBasicInfoView
        assignmentName={assignmentName}
        description={description}
        duration={duration}
        maxScore={maxScore}
        assignmentStatus={assignmentStatus}
        canSubmitLate={canSubmitLate}
        shouldShuffleQuestions={shouldShuffleQuestions}
        tags={tags}
        isStudent={isStudent}
        onEdit={onEdit}
      />

      <div className="mt-6">
        <TabsBar
          tabs={tabsArray}
          defaultTab={CREATE_ASSIGNMENT_TABS.QUESTION}
          onTabChange={setActiveTab}
        >
          <div className="mt-4 bg-background rounded-[22px] p-6 border border-border">
            {activeTab === CREATE_ASSIGNMENT_TABS.QUESTION &&
              (isStudent ? (
                canDoAssignment ? (
                  <StudentAssignmentQuestionsCard
                    ref={questionsCardRef}
                    questions={questions}
                    initialAnswers={answers}
                    submittedAnswers={submittedAnswers}
                    onAnswersChange={onAnswersChange}
                    onFilesChange={onFilesChange}
                    submissionId={submissionId}
                    assignmentId={assignmentId}
                  />
                ) : (
                  <StudentAssignmentReviewCard
                    questions={questions}
                    submittedAnswers={(submittedAnswers || []) as StudentSubmissionAnswer[]}
                  />
                )
              ) : (
                <TeacherAssignmentQuestionsCard questions={questions} />
              ))}
            {activeTab === CREATE_ASSIGNMENT_TABS.INSTRUCTIONS && (
              <AssignmentInstructionsView instructions={instructions} />
            )}
            {activeTab === CREATE_ASSIGNMENT_TABS.RUBRIC && !hideRubric && (
              <AssignmentRubricView rubric={rubric as unknown as string | null} />
            )}
            {activeTab === CREATE_ASSIGNMENT_TABS.ATTACHMENTS && (
              <AssignmentAttachmentsView attachments={attachments} />
            )}
          </div>
        </TabsBar>
      </div>
    </>
  )
}
