import { Button } from "@/app/components/ui/button"
import { FORM_HEADER_ICONS } from "@/lib/constants"
import { LucideIcon } from "lucide-react"
import { useRouter } from "next/navigation"

interface FormHeaderBaseProps {
  containerClassName?: string
  titleClassName?: string
  descriptionClassName?: string

  title?: string
  description?: string

  showBackButton?: boolean
  backButtonClassName?: string
  backButtonIcon?: LucideIcon
  backButtonText?: string
  showBackButtonText?: boolean
  onBack?: () => void

  actions?: {
    label: string
    onClick: () => void
    disabled?: boolean
    icon?: LucideIcon
    variant?: "default" | "outline" | "ghost"
    isLoading?: boolean
    loadingText?: string
  }[]

  layout?: "horizontal" | "vertical"
}

export function FormHeaderBase({
  containerClassName,
  titleClassName = "text-3xl font-black tracking-tight",
  descriptionClassName = "text-base text-muted-foreground font-medium",
  title,
  description,
  showBackButton = true,
  backButtonClassName = "rounded-full size-9 hover:bg-border",
  backButtonIcon: BackIcon = FORM_HEADER_ICONS.CHEVRON_LEFT,
  backButtonText = "Quay lại",
  showBackButtonText = false,
  onBack,
  actions = [],
  layout = "horizontal",
}: FormHeaderBaseProps) {
  const router = useRouter()

  const handleBack = onBack || (() => router.back())

  const finalTitleClassName = showBackButtonText
    ? "text-2xl font-black tracking-tight"
    : titleClassName
  const finalDescriptionClassName = showBackButtonText
    ? "text-sm text-muted-foreground font-medium"
    : descriptionClassName
  const descriptionMargin = showBackButtonText ? "mt-0" : "mt-1"

  return (
    <div
      className={
        containerClassName ||
        (layout === "horizontal"
          ? "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mx-6"
          : "flex flex-col gap-4 mx-6")
      }
    >
      <div className={`flex ${showBackButtonText ? "items-start" : "items-center"} gap-3`}>
        {showBackButton && (
          <Button variant="ghost" size="icon" className={backButtonClassName} onClick={handleBack}>
            <BackIcon className="h-5 w-5" />
          </Button>
        )}
        {showBackButtonText && (
          <Button
            variant="outline"
            onClick={handleBack}
            className="px-3 py-1 border rounded-full text-xs"
          >
            <FORM_HEADER_ICONS.ARROW_LEFT className="h-4 w-4 mr-2" />
            {backButtonText}
          </Button>
        )}
        <div>
          <h1 className={finalTitleClassName}>{title}</h1>
          {description && (
            <p className={`${finalDescriptionClassName} ${descriptionMargin}`}>{description}</p>
          )}
        </div>
      </div>

      {actions.length > 0 && (
        <div className="flex items-center gap-2">
          {actions.map((action, index) => {
            const Icon = action.icon
            const isDisabled = action.disabled || action.isLoading

            return (
              <Button
                key={index}
                variant={action.variant || "outline"}
                onClick={action.onClick}
                disabled={isDisabled}
                className={
                  action.variant === "outline"
                    ? "gap-1 px-4 h-10 rounded-3xl font-bold"
                    : "gap-1 h-9 rounded-3xl px-4 bg-primary shadow-xl shadow-primary/20 text-primary-foreground hover:bg-primary/90"
                }
              >
                {Icon && <Icon className="h-4 w-4 mr-2" />}
                {action.isLoading ? action.loadingText || "Đang xử lý..." : action.label}
              </Button>
            )
          })}
        </div>
      )}
    </div>
  )
}
