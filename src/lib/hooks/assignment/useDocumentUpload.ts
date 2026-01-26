import { ALLOWED_DOCUMENT_TYPES, MAX_FILE_SIZE } from "@/lib/constants/document-upload"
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

      // Check file size
      const oversizeFiles = validFiles.filter((file) => file.size > MAX_FILE_SIZE)

      // Check for duplicate file names
      const duplicateFiles = validFiles.filter((file) =>
        selectedFiles.some((existingFile) => existingFile.name === file.name)
      )

      if (invalidFiles.length > 0) {
        setError(
          `Tệp không hợp lệ: ${invalidFiles
            .map((f) => f.name)
            .join(", ")}. Chỉ cho phép PDF, DOC, DOCX, PPT, PPTX.`
        )
        return
      }

      if (oversizeFiles.length > 0) {
        setError(
          `Tệp quá lớn: ${oversizeFiles.map((f) => f.name).join(", ")}. Tối đa 10MB cho mỗi tệp.`
        )
        return
      }

      if (duplicateFiles.length > 0) {
        setError(
          `Bạn đã upload những file này rồi: ${duplicateFiles.map((f) => f.name).join(", ")}`
        )
        return
      }

      setError("")
      setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])

      // Convert File[] to FileList using DataTransfer
      if (validFiles.length > 0) {
        const dataTransfer = new DataTransfer()
        validFiles.forEach((file) => dataTransfer.items.add(file))
        await onFilesSelect?.(dataTransfer.files)
      } else {
        await onFilesSelect?.(null)
      }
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
