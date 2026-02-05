import {
  EMPTY_STATE_DEFAULTS,
  EMPTY_STATE_ICONS,
  EMPTY_STATE_SIZES,
} from "@/lib/constants/empty-state.constants"
import { EmptyStateProps, EmptyStateSizeConfig } from "@/lib/types/empty-state.types"
import { useMemo } from "react"

interface UseEmptyStateReturn {
  iconSrc: string
  sizeConfig: EmptyStateSizeConfig
  containerClass: string
}

export function useEmptyState({
  variant = EMPTY_STATE_DEFAULTS.VARIANT,
  size = EMPTY_STATE_DEFAULTS.SIZE,
  className = "",
}: Pick<EmptyStateProps, "variant" | "size" | "className">): UseEmptyStateReturn {
  return useMemo(() => {
    const iconSrc = EMPTY_STATE_ICONS[variant]
    const sizeConfig = EMPTY_STATE_SIZES[size]
    const containerClass = `flex flex-col items-center justify-center py-12 ${className}`.trim()

    return {
      iconSrc,
      sizeConfig,
      containerClass,
    }
  }, [variant, size, className])
}
