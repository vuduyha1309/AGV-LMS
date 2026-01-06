import { LucideIcon } from "lucide-react"

interface AssignmentFormCardProps {
  icon?: LucideIcon
  title: string
  children?: React.ReactNode
}

export function AssignmentFormCard({ icon: Icon, title, children }: AssignmentFormCardProps) {
  return (
    <div className="border rounded-[22px] px-6 py-5">
      <div className="flex items-center gap-2 mb-6">
        {Icon && <Icon className="h-5 w-5" />}
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  )
}
