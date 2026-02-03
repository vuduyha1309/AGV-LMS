"use client"

import { BookOpen, Loader2 } from "lucide-react"

import { LOADING_CONFIG, LOADING_LABELS } from "@/lib/constants/loading.constants"
import { cn } from "@/lib/utils"

interface DashboardLoadingProps {
  fullScreen?: boolean
  message?: string
  showLogo?: boolean
  showSpinner?: boolean
  className?: string
}

export function DashboardLoading({
  fullScreen = false,
  message = LOADING_LABELS.DEFAULT_MESSAGE,
  showLogo = true,
  showSpinner = true,
  className,
}: DashboardLoadingProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center",
        fullScreen && "fixed inset-0 z-50 bg-background",
        !fullScreen && "min-h-[400px] w-full",
        className
      )}
    >
      <div className="flex flex-col items-center gap-5 animate-in fade-in duration-500">
        {/* Logo with pulse animation */}
        {showLogo && (
          <div
            className={cn(
              "inline-flex items-center justify-center rounded-full",
              "bg-primary text-primary-foreground",
              "shadow-xs shadow-primary/30",
              LOADING_CONFIG.LOGO_SIZE_CLASS,
              LOADING_CONFIG.LOGO_ANIMATION_CLASS
            )}
          >
            <BookOpen size={LOADING_CONFIG.ICON_SIZE} strokeWidth={LOADING_CONFIG.ICON_STROKE} />
          </div>
        )}

        {/* Brand Name */}
        {showLogo && (
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            {LOADING_LABELS.BRAND_NAME}
          </h1>
        )}

        {/* Loading message and spinner */}
        <div className="flex items-center gap-2">
          {showSpinner && (
            <Loader2
              className={cn(LOADING_CONFIG.SPINNER_SIZE_CLASS, "animate-spin text-primary")}
            />
          )}
          <span className="text-sm text-muted-foreground font-medium">{message}</span>
        </div>
      </div>
    </div>
  )
}
