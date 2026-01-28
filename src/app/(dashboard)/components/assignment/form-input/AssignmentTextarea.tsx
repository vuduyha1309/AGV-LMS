import { forwardRef, PropsWithoutRef } from "react"

interface AssignmentTextareaProps extends PropsWithoutRef<React.JSX.IntrinsicElements["textarea"]> {
  label: string
  error?: string
  required?: boolean
  helperText?: string
  variant?: "default" | "compact"
  maxLength?: number
}

export const AssignmentTextarea = forwardRef<HTMLTextAreaElement, AssignmentTextareaProps>(
  (
    {
      label,
      error,
      required,
      helperText,
      className,
      variant = "default",
      maxLength,
      value,
      ...props
    },
    ref
  ) => {
    const textareaClassName =
      variant === "compact"
        ? "w-full px-3 py-2 text-sm bg-white border border-input-border/30 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-input-border transition-colors resize-none placeholder:text-gray-600 placeholder:font-medium shadow-sm hover:shadow-md"
        : "w-full px-3 py-3 text-sm bg-input-bg border border-input-border/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-input-border transition-colors resize-none placeholder:text-gray-600 placeholder:font-medium"

    const charCount = typeof value === "string" ? value.length : 0

    return (
      <div className="w-full">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
          {maxLength && (
            <span className={`ml-1 ${charCount > maxLength ? "text-red-500" : "text-gray-500"}`}>
              ({charCount}/{maxLength})
            </span>
          )}
        </label>
        <textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={`${textareaClassName} ${error ? "border-red-500" : ""} ${className || ""}`}
          {...props}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
      </div>
    )
  }
)

AssignmentTextarea.displayName = "AssignmentTextarea"
