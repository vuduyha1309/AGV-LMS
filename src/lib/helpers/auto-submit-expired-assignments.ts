import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import cron from "node-cron"

let isAutoSubmitJobStarted = false

export function initializeServer() {
  if (typeof window !== "undefined") return

  if (isAutoSubmitJobStarted) return

  startAutoSubmitJob()
}

export function startAutoSubmitJob() {
  if (isAutoSubmitJobStarted) return

  isAutoSubmitJobStarted = true

  // Run every 10 seconds to check for expired submissions
  // Pattern: "*/10 * * * * *" = every 10 seconds, every minute, every hour, every day, every month, every day of week
  cron.schedule("*/10 * * * * *", async () => {
    const baseUrl = process.env.BLITZ_DEV_SERVER_ORIGIN || "http://localhost:3000"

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

      await response.text()
    } catch (error) {}
  })
}
