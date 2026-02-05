"use client"

import { EMPTY_STATE_DEFAULTS } from "@/lib/constants/empty-state.constants"
import { useEmptyState } from "@/lib/hooks/common"
import { EmptyStateProps } from "@/lib/types/empty-state.types"
import Image from "next/image"

export function EmptyState({ variant, title, description, className, size }: EmptyStateProps) {
  const { iconSrc, sizeConfig, containerClass } = useEmptyState({ variant, size, className })

  return (
    <div className={containerClass}>
      <Image
        src={iconSrc}
        alt={EMPTY_STATE_DEFAULTS.ALT_TEXT}
        width={sizeConfig.icon}
        height={sizeConfig.icon}
        className="mb-4 opacity-60"
      />
      {title && (
        <p className={`text-muted-foreground font-medium ${sizeConfig.textClass}`}>{title}</p>
      )}
      {description && <p className="text-muted-foreground/70 text-sm mt-1">{description}</p>}
    </div>
  )
}
