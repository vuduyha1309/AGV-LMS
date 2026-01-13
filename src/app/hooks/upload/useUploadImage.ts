"use client"

import { STORAGE_PATHS, UPLOAD_MESSAGES } from "@/lib/constants"
import { useCallback, useState } from "react"

interface UploadResult {
  success: boolean
  url?: string
  objectName?: string
  error?: string
}

interface UseUploadImageReturn {
  upload: (file: File, path?: string) => Promise<UploadResult>
  isUploading: boolean
  error: string | null
  reset: () => void
}

export function useUploadImage(): UseUploadImageReturn {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const upload = useCallback(
    async (file: File, path: string = STORAGE_PATHS.COURSE_THUMBNAILS): Promise<UploadResult> => {
      setIsUploading(true)
      setError(null)

      try {
        const formData = new FormData()
        formData.append("file", file)
        formData.append("path", path)

        const response = await fetch("/api/upload/image", {
          method: "POST",
          body: formData,
        })

        const result = await response.json()

        if (!response.ok) {
          setError(result.error || UPLOAD_MESSAGES.UPLOAD_ERROR)
          return { success: false, error: result.error }
        }

        return {
          success: true,
          url: result.url,
          objectName: result.objectName,
        }
      } catch (err) {
        const errorMessage = UPLOAD_MESSAGES.UPLOAD_ERROR
        setError(errorMessage)
        return { success: false, error: errorMessage }
      } finally {
        setIsUploading(false)
      }
    },
    []
  )

  const reset = useCallback(() => {
    setError(null)
    setIsUploading(false)
  }, [])

  return {
    upload,
    isUploading,
    error,
    reset,
  }
}
