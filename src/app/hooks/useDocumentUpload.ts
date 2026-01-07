import { ALLOWED_DOCUMENT_TYPES } from "@/lib/constants/document-upload"
import { useRef, useState } from "react"

export function useDocumentUpload(
  onFilesSelect?: (files: FileList | null) => void | Promise<void>
) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [error, setError] = useState<string>("")

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files) {
      const validFiles = Array.from(files).filter((file) => {
        return ALLOWED_DOCUMENT_TYPES.includes(file.type)
      })

      const invalidFiles = Array.from(files).filter(
        (file) => !ALLOWED_DOCUMENT_TYPES.includes(file.type)
      )

      if (invalidFiles.length > 0) {
        setError(
          `Tệp không hợp lệ: ${invalidFiles
            .map((f) => f.name)
            .join(", ")}. Chỉ cho phép PDF, DOC, DOCX, PPT, PPTX.`
        )
      } else {
        setError("")
      }

      setSelectedFiles(validFiles)
      await onFilesSelect?.(
        validFiles.length > 0 ? (Object.assign(files, validFiles) as FileList) : null
      )
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024)
    return mb.toFixed(2) + " MB"
  }

  return {
    fileInputRef,
    selectedFiles,
    error,
    handleFileSelect,
    handleButtonClick,
    handleRemoveFile,
    formatFileSize,
  }
}
