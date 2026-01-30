"use client"

import {
  AttachmentsCard,
  InstructionsCard,
  QuestionsCard,
  RubricCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list"
import { CREATE_ASSIGNMENT_TABS, CREATE_ASSIGNMENT_TABS_ARRAY } from "@/lib/constants"
import type { FormData } from "@/lib/types/assignment.types"
import { useState } from "react"

interface FormTabsProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
  isEditing?: boolean
  isLoading?: boolean
}

export function FormTabs({ formData, onFormChange, assignmentId, isLoading }: FormTabsProps) {
  const [activeTab, setActiveTab] = useState(CREATE_ASSIGNMENT_TABS.QUESTION)

  const tabsArray = CREATE_ASSIGNMENT_TABS_ARRAY

  return (
    <div className="mt-6">
      <TabsBar
        tabs={tabsArray}
        defaultTab={CREATE_ASSIGNMENT_TABS.QUESTION}
        onTabChange={setActiveTab}
      >
        <div className="mt-4">
          {activeTab === CREATE_ASSIGNMENT_TABS.QUESTION && (
            <QuestionsCard
              formData={formData}
              assignmentId={assignmentId}
              onFormChange={onFormChange}
            />
          )}
          {activeTab === CREATE_ASSIGNMENT_TABS.INSTRUCTIONS && (
            <InstructionsCard formData={formData} onFormChange={onFormChange} />
          )}
          {activeTab === CREATE_ASSIGNMENT_TABS.RUBRIC && (
            <RubricCard
              formData={formData}
              assignmentId={assignmentId}
              onFormChange={onFormChange}
            />
          )}
          {activeTab === CREATE_ASSIGNMENT_TABS.ATTACHMENTS && (
            <AttachmentsCard
              formData={formData}
              onFormChange={onFormChange}
              assignmentId={assignmentId}
              isLoading={isLoading}
            />
          )}
        </div>
      </TabsBar>
    </div>
  )
}
