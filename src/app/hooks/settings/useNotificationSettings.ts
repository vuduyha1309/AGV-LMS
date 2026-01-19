"use client"

import updateNotificationSettings from "@/app/(dashboard)/data/mutations/setting/update-notification-settings.mutation"
import getNotificationSettings from "@/app/(dashboard)/data/queries/notification/get-notification-settings.query"
import { DEFAULT_PREFERENCES, SETTINGS_LABELS } from "@/lib/constants"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useCallback } from "react"
import { toast } from "sonner"

export interface NotificationPreferences {
  courseUpdates: boolean
  discussionReplies: boolean
  assignmentDeadlines: boolean
  newEnrollments: boolean
}

interface UseNotificationSettingsReturn {
  preferences: NotificationPreferences
  isLoading: boolean
  togglePreference: (key: keyof NotificationPreferences) => void
}

export function useNotificationSettings(): UseNotificationSettingsReturn {
  const [settings, { isLoading, refetch }] = useQuery(getNotificationSettings, null, {
    suspense: false,
  })
  const [updateMutation] = useMutation(updateNotificationSettings)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const preferences: NotificationPreferences = settings
    ? {
        courseUpdates: settings.courseUpdates,
        discussionReplies: settings.discussionReplies,
        assignmentDeadlines: settings.assignmentDeadlines,
        newEnrollments: settings.newEnrollments,
      }
    : DEFAULT_PREFERENCES

  const togglePreference = useCallback(
    async (key: keyof NotificationPreferences) => {
      const newPreferences = {
        ...preferences,
        [key]: !preferences[key],
      }

      try {
        await updateMutation(newPreferences)
        await refetch()
      } catch (error) {
        console.error("Update notification settings error:", error)
        toast.error(SETTINGS_LABELS.NOTIFICATIONS.ERROR)
      }
    },
    [preferences, updateMutation, refetch]
  )

  return {
    preferences,
    isLoading,
    togglePreference,
  }
}
