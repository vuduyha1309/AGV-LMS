import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import cron from "node-cron"

export function initializeServer() {
  if (typeof window !== "undefined") return

  startAutoSubmitJob()
}

export function startAutoSubmitJob() {
  cron.schedule("* * * * *", async () => {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL

    const apiKey = process.env.CRON_API_KEY
    if (!apiKey) {
      console.warn(SUBMISSION_ERROR_MESSAGES.CRON_API_KEY_NOT_CONFIGURED)
      return
    }

    try {
      const response = await fetch(`${baseUrl}/api/submission`, {
        method: "GET",
        headers: { "x-api-key": apiKey },
      })

      if (!response.ok) {
        throw new Error(`Status ${response.status}: ${response.statusText}`)
      }
    } catch (error) {
      console.error(`[Auto-submit Job] Error:`, error instanceof Error ? error.message : error)
    }
  })
}
