import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        {...props}
        ref={ref}
        className={cn(
          "flex w-full min-w-0 bg-input/30 border border-input px-3 text-base shadow-sm transition-colors",
          "h-9 rounded-full md:text-sm",
          "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:border-ring focus-visible:ring-ring/50",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-invalid:ring-[3px]",
          "dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
          className
        )}
        onKeyDown={(e) => {
          if (type === "number") {
            if (["e", "E", "+"].includes(e.key)) {
              e.preventDefault()
            }
            if (e.key === "-" && props.min !== undefined && Number(props.min) >= 0) {
              e.preventDefault()
            }
          }
          props.onKeyDown?.(e)
        }}
        onWheel={(e) => {
          if (type === "number") (e.target as HTMLInputElement).blur()
          props.onWheel?.(e)
        }}
        onBlur={(e) => {
          if (type === "number") {
            const val = e.target.value
            if (val !== "" && props.min !== undefined) {
              const num = Number(val)
              if (num < Number(props.min)) {
                e.target.value = String(props.min)
                props.onChange?.(e as React.ChangeEvent<HTMLInputElement>)
              }
            }
          }
          props.onBlur?.(e)
        }}
        onChange={(e) => {
          if (type === "number") {
            const val = e.target.value
            if (val !== "") {
              const num = Number(val)
              if (props.max !== undefined && num > Number(props.max)) {
                return
              }
            }
          }
          props.onChange?.(e)
        }}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
