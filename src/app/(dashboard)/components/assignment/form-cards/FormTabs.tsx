"use client"

import {
  AttachmentsCard,
  InstructionsCard,
  QuestionsCard,
  RubricCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"
import { CREATE_ASSIGNMENT_TABS, CREATE_ASSIGNMENT_TABS_ARRAY } from "@/lib/constants"
import type { FormData } from "@/lib/types/assignment.types"
import { useMemo, useState } from "react"

interface FormTabsProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
  isEditing?: boolean
}

export function FormTabs({ formData, onFormChange, assignmentId }: FormTabsProps) {
  const [activeTab, setActiveTab] = useState(CREATE_ASSIGNMENT_TABS.QUESTION)

  const tabsArray = CREATE_ASSIGNMENT_TABS_ARRAY

  // Convert QuizQuestion to Question for display
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const initialQuestions = useMemo((): Question[] => {
    if (!formData.questions || formData.questions.length === 0) {
      return []
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return formData.questions.map((q: any) => ({
      id: q.id || Math.random().toString(36).substr(2, 9),
      question: q.question || "",
      content: q.content?.type ? q.content : { type: "single-choice", options: [], body: "" },
      answer: q.answer,
    }))
  }, [formData.questions])

  return (
    <div className="mt-6">
      <TabsBar
        tabs={tabsArray}
        defaultTab={CREATE_ASSIGNMENT_TABS.QUESTION}
        onTabChange={setActiveTab}
      >
        <div className="mt-4">
          {activeTab === CREATE_ASSIGNMENT_TABS.QUESTION && (
            <QuestionsCard assignmentId={assignmentId} initialQuestions={initialQuestions} />
          )}
          {activeTab === CREATE_ASSIGNMENT_TABS.INSTRUCTIONS && (
            <InstructionsCard formData={formData} onFormChange={onFormChange} />
          )}
          {activeTab === CREATE_ASSIGNMENT_TABS.RUBRIC && (
            <RubricCard formData={formData} onFormChange={onFormChange} />
          )}
          {activeTab === CREATE_ASSIGNMENT_TABS.ATTACHMENTS && (
            <AttachmentsCard
              formData={formData}
              onFormChange={onFormChange}
              assignmentId={assignmentId}
            />
          )}
        </div>
      </TabsBar>
    </div>
  )
}
