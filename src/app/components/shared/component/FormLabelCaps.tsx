import { FormLabel } from "@/app/components/ui/form"
import { Label } from "@/app/components/ui/label"
import { cn } from "@/lib/utils"
import * as React from "react"

interface FormLabelCapsProps extends React.ComponentProps<typeof Label> {
  children: React.ReactNode
  asFormLabel?: boolean
}

export function FormLabelCaps({
  className,
  children,
  asFormLabel = false,
  ...props
}: FormLabelCapsProps) {
  const labelClassName = cn(
    "text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]",
    className
  )

  if (asFormLabel) {
    return (
      <FormLabel className={labelClassName} {...props}>
        {children}
      </FormLabel>
    )
  }

  return (
    <Label className={labelClassName} {...props}>
      {children}
    </Label>
  )
}
