"use client"

import { useUploadVideo } from "@/app/hooks/upload"
import { UPLOAD_CONFIG } from "@/lib/constants"
import { useCallback, useRef, useState } from "react"

interface UseVideoUploadOptions {
  initialValue?: string
  path?: string
  onChange: (url: string) => void
  onRemove?: () => void
}

export function useVideoUpload({ initialValue, path, onChange, onRemove }: UseVideoUploadOptions) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialValue || null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { upload, isUploading, error, reset } = useUploadVideo()

  const handleFile = useCallback(
    async (file: File) => {
      // Validate file type
      const allowedTypes: string[] = [...UPLOAD_CONFIG.ALLOWED_VIDEO_TYPES]
      if (!allowedTypes.includes(file.type)) {
        return
      }

      // Validate file size
      if (file.size > UPLOAD_CONFIG.MAX_VIDEO_SIZE) {
        return
      }

      // Create preview URL
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(objectUrl)

      // Upload file
      const result = await upload(file, path)
      if (result.success && result.url) {
        // Revoke object URL and set server URL
        URL.revokeObjectURL(objectUrl)
        setPreviewUrl(result.url)
        onChange(result.url)
      } else {
        URL.revokeObjectURL(objectUrl)
        setPreviewUrl(initialValue || null)
      }
    },
    [upload, path, onChange, initialValue]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      const file = e.dataTransfer.files[0]
      if (file) {
        handleFile(file)
      }
    },
    [handleFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleClick = useCallback(() => {
    inputRef.current?.click()
  }, [])

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        handleFile(file)
      }
    },
    [handleFile]
  )

  const handleRemove = useCallback(() => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl)
    }
    setPreviewUrl(null)
    onChange("")
    onRemove?.()
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }, [onChange, onRemove, previewUrl])

  return {
    // State
    isDragOver,
    previewUrl,
    isUploading,
    error,
    inputRef,
    // Handlers
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleClick,
    handleInputChange,
    handleRemove,
    reset,
  }
}
