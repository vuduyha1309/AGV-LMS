import {
  EmptyStateSize,
  EmptyStateSizeConfig,
  EmptyStateVariant,
} from "@/lib/types/empty-state.types"

export const EMPTY_STATE_ICONS: Record<EmptyStateVariant, string> = {
  notification: "/icon/empty-notification.svg",
  discussion: "/icon/empty-discussion.svg",
  assignment: "/icon/empty-assignment.svg",
  course: "/icon/empty-course.svg",
  search: "/icon/empty-search.svg",
  enrollment: "/icon/empty-enrollment.svg",
  list: "/icon/empty-list.svg",
}

export const EMPTY_STATE_SIZES: Record<EmptyStateSize, EmptyStateSizeConfig> = {
  sm: { icon: 80, textClass: "text-sm" },
  md: { icon: 120, textClass: "text-base" },
  lg: { icon: 160, textClass: "text-lg" },
}

export const EMPTY_STATE_DEFAULTS = {
  VARIANT: "list" as EmptyStateVariant,
  SIZE: "md" as EmptyStateSize,
  ALT_TEXT: "Empty state",
}
