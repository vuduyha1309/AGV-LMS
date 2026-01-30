import { ALLOWED_DOCUMENT_TYPES, MAX_FILE_SIZE } from "@/lib/constants/document-upload"
import { useRef, useState } from "react"

const MAX_TOTAL_FILES = 10

export function useDocumentUpload(
  onFilesSelect?: (files: FileList | null) => void | Promise<void>,
  existingFilesCount = 0,
  existingFileNames: string[] = []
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

      // Check total file count FIRST - before any other validation
      const totalFilesAfter = existingFilesCount + selectedFiles.length + validFiles.length
      if (totalFilesAfter > MAX_TOTAL_FILES) {
        const availableSlots = MAX_TOTAL_FILES - existingFilesCount - selectedFiles.length
        setError(
          `Bạn chỉ có thể thêm tối đa ${availableSlots} file nữa. Hiện tại đã có ${existingFilesCount} file, còn ${selectedFiles.length} file chờ upload.`
        )
        return
      }

      if (invalidFiles.length > 0) {
        setError(
          `Tệp không hợp lệ: ${invalidFiles
            .map((f) => f.name)
            .join(", ")}. Chỉ cho phép PDF, DOC, DOCX, PPT, PPTX.`
        )
        return
      }

      // Check file size
      const oversizeFiles = validFiles.filter((file) => file.size > MAX_FILE_SIZE)

      if (oversizeFiles.length > 0) {
        setError(
          `Tệp quá lớn: ${oversizeFiles.map((f) => f.name).join(", ")}. Tối đa 10MB cho mỗi tệp.`
        )
        return
      }

      // Check for duplicate file names in pending uploads
      const duplicateFiles = validFiles.filter((file) =>
        selectedFiles.some((existingFile) => existingFile.name === file.name)
      )

      if (duplicateFiles.length > 0) {
        setError(
          `Bạn đã upload những file này rồi: ${duplicateFiles.map((f) => f.name).join(", ")}`
        )
        return
      }

      // Check for duplicate file names in DB
      const dbDuplicates = validFiles.filter((file) => existingFileNames.includes(file.name))

      if (dbDuplicates.length > 0) {
        setError(`Những file này đã tồn tại: ${dbDuplicates.map((f) => f.name).join(", ")}`)
        return
      }

      setError("")
      setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])

      // Only call onFilesSelect if all validations passed
      if (validFiles.length > 0) {
        const dataTransfer = new DataTransfer()
        validFiles.forEach((file) => dataTransfer.items.add(file))
        await onFilesSelect?.(dataTransfer.files)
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
