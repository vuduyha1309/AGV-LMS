"use client"

import { Button } from "@/app/components/ui/button"
import { Textarea } from "@/app/components/ui/textarea"
import { DISCUSSION_THREAD_LABELS } from "@/lib/constants"
import { Send } from "lucide-react"

interface DiscussionReplyInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  isSubmitting: boolean
}

export function DiscussionReplyInput({
  value,
  onChange,
  onSubmit,
  isSubmitting,
}: DiscussionReplyInputProps) {
  return (
    <div className="sticky bottom-6 shadow-2xl shadow-primary/20 border border-primary/20 bg-card rounded-3xl overflow-hidden z-20">
      <div className="p-2 flex gap-2">
        <div className="flex-1 bg-muted rounded-2xl px-4 flex items-center">
          <Textarea
            className="w-full py-3 bg-transparent border-none focus:outline-none focus:ring-0 text-sm font-medium resize-none min-h-[48px] max-h-[120px]"
            placeholder={DISCUSSION_THREAD_LABELS.REPLY_PLACEHOLDER}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
        <Button
          className="h-12 w-12 rounded-2xl p-0 shadow-lg shadow-primary/20 shrink-0"
          disabled={!value.trim() || isSubmitting}
          onClick={onSubmit}
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
