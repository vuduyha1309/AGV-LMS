"use client"

import { useUploadImage } from "@/app/hooks/upload"
import { UPLOAD_CONFIG } from "@/lib/constants"
import { useCallback, useRef, useState } from "react"

interface UseImageUploadOptions {
  initialValue?: string
  path?: string
  onChange: (url: string) => void
  onRemove?: () => void
}

export function useImageUpload({ initialValue, path, onChange, onRemove }: UseImageUploadOptions) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialValue || null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { upload, isUploading, error, reset } = useUploadImage()

  const handleFile = useCallback(
    async (file: File) => {
      // Validate file type
      const allowedTypes: string[] = [...UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES]
      if (!allowedTypes.includes(file.type)) {
        return
      }

      // Validate file size
      if (file.size > UPLOAD_CONFIG.MAX_IMAGE_SIZE) {
        return
      }

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      const result = await upload(file, path)
      if (result.success && result.url) {
        onChange(result.url)
      } else {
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
    setPreviewUrl(null)
    onChange("")
    onRemove?.()
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }, [onChange, onRemove])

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
