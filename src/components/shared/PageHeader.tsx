"use client"

import { ReactNode } from "react"
import { ChevronLeft, ChevronRight, Home } from "lucide-react"
import RightButtons from "@/components/shared/RightButtons"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface RightButton {
  label: string
  icon?: ReactNode
  onClick?: () => void
}

interface PageHeaderProps {
  title: string
  subtitle?: string
  children?: ReactNode
  onBack?: () => void
  breadcrumbs?: BreadcrumbItem[]
  rightButtons?: RightButton[]
}

export default function PageHeader({
  title,
  subtitle,
  children,
  onBack,
  breadcrumbs,
  rightButtons,
}: PageHeaderProps) {
  return (
    <div>
      {/* Breadcrumb */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="bg-white flex items-center text-sm text-gray-600 gap-2 py-5">
          <div className="flex items-center pr-4 relative pl-4">
            <Home size={20} className="text-gray-400" />
            <div className="absolute right-0 top-0 border-r border-gray-300 h-2/3" />
          </div>
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              {item.href ? (
                <a href={item.href} className="hover:text-foreground transition-colors">
                  {item.label}
                </a>
              ) : (
                <span
                  className={index === breadcrumbs.length - 1 ? "text-gray-900 font-medium" : ""}
                >
                  {item.label}
                </span>
              )}
              {index < breadcrumbs.length - 1 && (
                <ChevronRight size={18} className="text-gray-400" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Border Top Separator */}
      <div className="border-t border-gray-200" />

      {/* Header Content */}
      <div className="bg-white flex items-center justify-between gap-6 px-8 py-7">
        {/* Left: Back button + Title */}
        <div className="flex items-center gap-5">
          {onBack && (
            <button onClick={onBack} className="text-gray-400 hover:text-gray-600 rounded-md">
              <ChevronLeft size={20} />
            </button>
          )}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
          </div>
        </div>

        {/* Right: Buttons */}
        <RightButtons buttons={rightButtons} />
      </div>

      {children && <div className="bg-white">{children}</div>}
    </div>
  )
}
