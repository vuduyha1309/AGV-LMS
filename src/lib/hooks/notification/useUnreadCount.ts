"use client"

import getUnreadCount from "@/app/(dashboard)/data/queries/notification/get-unread-count.query"
import { useQuery } from "@blitzjs/rpc"

export function useUnreadCount() {
  const [unreadCount, { refetch }] = useQuery(getUnreadCount, undefined, {
    // refetchInterval: 30000,
    suspense: false,
  })

  return {
    unreadCount: unreadCount || 0,
    refetch,
  }
}
