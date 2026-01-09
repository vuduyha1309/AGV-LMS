"use client"

import {
  AttachmentsCard,
  InstructionsCard,
  QuestionsCard,
  RubricCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { CREATE_ASSIGNMENT_TABS } from "@/lib/constants"
import { useState } from "react"

interface FormTabsProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function FormTabs({ formData, onFormChange }: FormTabsProps) {
  const tabs = CREATE_ASSIGNMENT_TABS

  const [activeTab, setActiveTab] = useState(tabs[0].id)

  return (
    <div className="mt-6">
      <TabsBar tabs={tabs} defaultTab={tabs[0].id} onTabChange={setActiveTab}>
        <div className="mt-4">
          {activeTab === tabs[0].id && (
            <QuestionsCard formData={formData} onFormChange={onFormChange} />
          )}
          {activeTab === tabs[1].id && (
            <InstructionsCard formData={formData} onFormChange={onFormChange} />
          )}
          {activeTab === tabs[2].id && (
            <RubricCard formData={formData} onFormChange={onFormChange} />
          )}
          {activeTab === tabs[3].id && (
            <AttachmentsCard formData={formData} onFormChange={onFormChange} />
          )}
        </div>
      </TabsBar>
    </div>
  )
}
