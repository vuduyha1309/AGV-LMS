import { forwardRef, PropsWithoutRef } from "react"

interface AssignmentInputProps extends PropsWithoutRef<React.JSX.IntrinsicElements["input"]> {
  label?: string
  error?: string
  required?: boolean
  helperText?: string
  maxLength?: number
}

export const AssignmentInput = forwardRef<HTMLInputElement, AssignmentInputProps>(
  ({ label, error, required, helperText, maxLength, className, value, ...props }, ref) => {
    const charCount = typeof value === "string" ? value.length : 0

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
            {maxLength && (
              <span className={`ml-1 ${charCount > maxLength ? "text-red-500" : "text-gray-500"}`}>
                ({charCount}/{maxLength})
              </span>
            )}
          </label>
        )}
        <input
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={`w-full px-3 py-2 text-sm bg-input-bg border border-input-border/30 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-input-border transition-colors placeholder:text-gray-600 placeholder:font-medium ${
            error ? "border-red-500" : ""
          } ${className || ""}`}
          {...props}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
      </div>
    )
  }
)

AssignmentInput.displayName = "AssignmentInput"
