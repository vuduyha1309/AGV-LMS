import { NotificationType } from "@prisma/client"

export interface NotificationData {
  id: string
  type: NotificationType
  title: string
  message: string
  isRead: boolean
  linkUrl: string | null
  createdAt: Date
  sender?: {
    name: string | null
    image: string | null
  } | null
  course?: {
    title: string
  } | null
}

export interface NotificationDetailData extends NotificationData {
  submission?: {
    id: string
    lesson: {
      title: string
    }
  } | null
}
