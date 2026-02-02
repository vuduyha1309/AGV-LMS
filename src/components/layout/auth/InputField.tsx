import { Input } from "@/components/ui/input"
import React, { forwardRef } from "react"

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  rightLabel?: React.ReactNode
  error?: string
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, rightLabel, error, ...props }, ref) => {
    return (
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            {label}
          </label>
          {rightLabel}
        </div>

        <Input ref={ref} {...props} />

        {error && <p className="mt-1 text-xs text-destructive font-medium">{error}</p>}
      </div>
    )
  }
)

InputField.displayName = "InputField"
