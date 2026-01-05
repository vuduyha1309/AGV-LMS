import { PropsWithoutRef } from "react"

interface AssignmentInputLabelProps extends PropsWithoutRef<React.JSX.IntrinsicElements["label"]> {
  children: React.ReactNode
  required?: boolean
}

export function AssignmentInputLabel({
  children,
  required,
  className,
  ...props
}: AssignmentInputLabelProps) {
  return (
    <label
      className={`block text-sm font-semibold text-gray-900 mb-2 ${className || ""}`}
      {...props}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  )
}
