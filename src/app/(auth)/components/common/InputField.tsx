import React, { forwardRef } from "react"

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  rightLabel?: React.ReactNode
  error?: string
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, rightLabel, error, className = "", ...props }, ref) => {
    return (
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            {label}
          </label>
          {rightLabel && (
            <div className="text-[11px] font-bold text-blue-600 hover:text-blue-700 cursor-pointer uppercase tracking-wider">
              {rightLabel}
            </div>
          )}
        </div>
        <input
          ref={ref}
          className={`
            w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl
            focus:ring-blue-500 focus:border-blue-500 block p-3.5
            placeholder-gray-400 transition-colors
            ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    )
  }
)

InputField.displayName = "InputField"
