import { forwardRef, PropsWithoutRef } from "react"

interface AssignmentSelectProps extends PropsWithoutRef<React.JSX.IntrinsicElements["select"]> {
  label: string
  options: { value: string | number; label: string }[]
  error?: string
  required?: boolean
  helperText?: string
  placeholder?: string
}

export const AssignmentSelect = forwardRef<HTMLSelectElement, AssignmentSelectProps>(
  ({ label, options, error, required, helperText, placeholder, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select
          ref={ref}
          className={`w-full px-3 py-2 text-sm bg-input-bg border border-input-border/30 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-input-border transition-colors ${
            error ? "border-red-500" : ""
          } ${className || ""}`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
      </div>
    )
  }
)

AssignmentSelect.displayName = "AssignmentSelect"
