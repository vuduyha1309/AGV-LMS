"use client"

import { Button } from "@/app/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import * as React from "react"

interface PageHeaderAction {
  label: string
  icon?: React.ReactNode
  variant?: "default" | "outline" | "ghost"
  onClick?: () => void
  disabled?: boolean
  type?: "button" | "submit"
}

interface PageHeaderProps {
  title: string
  description?: string
  showBackButton?: boolean
  primaryAction?: PageHeaderAction
  secondaryAction?: PageHeaderAction
  rightContent?: React.ReactNode
  className?: string
}

export function PageHeader({
  title,
  description,
  showBackButton = false,
  primaryAction,
  secondaryAction,
  rightContent,
  className,
}: PageHeaderProps) {
  const router = useRouter()

  return (
    <div
      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        className ?? ""
      }`}
    >
      {/* Left side: Back button + Title */}
      <div className="flex items-center gap-3">
        {showBackButton && (
          <Button
            variant="secondary"
            size="icon"
            className="bg-transparent rounded-full siz-9"
            onClick={() => router.back()}
            type="button"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        )}
        <div>
          <h2 className="text-3xl font-black tracking-tight">{title}</h2>
          {description && (
            <p className="text-sm text-muted-foreground font-medium">{description}</p>
          )}
        </div>
      </div>

      {/* Right side: Actions */}
      {(primaryAction || secondaryAction || rightContent) && (
        <div className="flex items-center gap-2">
          {rightContent}
          {secondaryAction && (
            <Button
              variant={secondaryAction.variant ?? "outline"}
              className="gap-1 px-3 h-10 bg-muted/50 rounded-3xl hover:bg-muted hover:text-foreground"
              onClick={secondaryAction.onClick}
              disabled={secondaryAction.disabled}
              type={secondaryAction.type ?? "button"}
            >
              {secondaryAction.icon}
              {secondaryAction.label}
            </Button>
          )}
          {primaryAction && (
            <Button
              className="gap-1 h-10 rounded-3xl px-6 bg-primary shadow-xl shadow-primary/20 font-bold text-primary-foreground hover:bg-primary/90"
              onClick={primaryAction.onClick}
              disabled={primaryAction.disabled}
              type={primaryAction.type ?? "button"}
            >
              {primaryAction.icon}
              {primaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
