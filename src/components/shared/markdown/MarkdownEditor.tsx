"use client"

import { MarkdownRenderer } from "@/components/shared/markdown/MarkdownRenderer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { LESSON_FORM_LABELS } from "@/lib/constants"
import { useState } from "react"

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  maxLength?: number
}

export function MarkdownEditor({
  value,
  onChange,
  placeholder = LESSON_FORM_LABELS.MARKDOWN.PLACEHOLDER,
  className = "",
  maxLength,
}: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit")

  return (
    <div className={`space-y-3 ${className}`}>
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "edit" | "preview")}
        className="w-full"
      >
        <div className="flex items-center justify-between mb-2">
          <TabsList className="bg-input/20 h-9 p-1 rounded-xl">
            <TabsTrigger
              value="edit"
              className="px-4 py-1.5 text-xs font-bold rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
            >
              {LESSON_FORM_LABELS.MARKDOWN.EDIT}
            </TabsTrigger>
            <TabsTrigger
              value="preview"
              className="px-4 py-1.5 text-xs font-bold rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
            >
              {LESSON_FORM_LABELS.MARKDOWN.PREVIEW}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="edit" className="mt-0 ring-offset-transparent focus-visible:ring-0">
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="min-h-[200px] bg-input/10 border-input rounded-2xl resize-none focus-visible:ring-primary/20 transition-all font-mono text-sm leading-relaxed p-4"
            maxLength={maxLength}
          />
        </TabsContent>

        <TabsContent
          value="preview"
          className="mt-0 min-h-[200px] border border-input rounded-2xl bg-input/5 p-4 overflow-y-auto no-scrollbar ring-offset-transparent focus-visible:ring-0"
        >
          {value ? (
            <MarkdownRenderer content={value} />
          ) : (
            <p className="text-sm text-muted-foreground italic">
              Nội dung xem trước sẽ hiển thị ở đây...
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
