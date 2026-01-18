import React, { forwardRef } from "react"

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  rightLabel?: React.ReactNode
  error?: string
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, rightLabel, error, className = "", ...props }, ref) => {
    return (
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            {label}
          </label>
          {rightLabel}
        </div>

        <input
          ref={ref}
          className={`
            w-full block
            bg-[var(--input-bg-custom)] 
            border-[0.8px] border-[var(--input-border-custom)]
            text-foreground 
            rounded-[30px]
            text-[14px] leading-[20px] 
            px-[12px] py-[4px]       
            
            placeholder:text-muted-foreground/50 
            focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary 
            transition-colors duration-200
            
            ${error ? "border-destructive focus:border-destructive focus:ring-destructive/20" : ""}
            ${className}
          `}
          {...props}
        />

        {error && <p className="mt-1 text-xs text-destructive font-medium">{error}</p>}
      </div>
    )
  }
)

InputField.displayName = "InputField"
