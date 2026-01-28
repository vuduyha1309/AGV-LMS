import { Button } from "@/components/ui/button"
import { ARRAY_LENGTH } from "@/lib/constants"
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
  searchComponent?: React.ReactNode
}

export function FormHeaderBase({
  containerClassName,
  titleClassName = "text-3xl font-bold tracking-tight",
  descriptionClassName = "text-base text-muted-foreground font-medium",
  title,
  description,
  showBackButton = true,
  backButtonClassName = "rounded-full size-9 hover:bg-border",
  backButtonIcon: BackIcon,
  backButtonText = "Quay lại",
  showBackButtonText = false,
  onBack,
  actions = [],
  layout = "horizontal",
  searchComponent,
}: FormHeaderBaseProps) {
  const router = useRouter()

  const handleBack = onBack || (() => router.back())

  const finalTitleClassName = showBackButtonText
    ? "text-2xl font-bold tracking-tight"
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
        {showBackButton && BackIcon && (
          <Button
            variant="secondary"
            size="icon"
            className={backButtonClassName}
            onClick={handleBack}
          >
            <BackIcon className="h-5 w-5" />
          </Button>
        )}
        {showBackButtonText && BackIcon && (
          <Button variant="secondary" onClick={handleBack} className="px-3 py-1 text-sm">
            <BackIcon className="h-4 w-4 mr-2" />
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

      <div className="flex items-center gap-4 flex-wrap">
        {searchComponent && <div>{searchComponent}</div>}

        {actions.length > ARRAY_LENGTH.HAS_ITEMS && (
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
                      ? "gap-1 px-4 py-2 h-auto rounded-3xl font-bold"
                      : "gap-1 px-4 py-2 h-auto rounded-3xl bg-primary shadow-xl shadow-primary/20 text-primary-foreground hover:bg-primary/90"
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
    </div>
  )
}
