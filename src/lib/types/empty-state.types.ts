export type EmptyStateVariant =
  | "notification"
  | "discussion"
  | "assignment"
  | "course"
  | "search"
  | "enrollment"
  | "list"

export type EmptyStateSize = "sm" | "md" | "lg"

export interface EmptyStateProps {
  variant?: EmptyStateVariant
  title?: string
  description?: string
  className?: string
  size?: EmptyStateSize
}

export interface EmptyStateSizeConfig {
  icon: number
  textClass: string
}
