import { validateFiles } from "@/lib/helpers/file-validation"
import { useState } from "react"

interface UseFileSelectionProps {
  maxTotalFiles?: number
  existingFiles?: { fileName: string }[]
  onFileChange?: (files: File[]) => void
}

export function useFileSelection({
  maxTotalFiles = 10,
  existingFiles = [],
  onFileChange,
}: UseFileSelectionProps) {
  const [files, setFiles] = useState<File[]>([])
  const [fileError, setFileError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return

    const newFiles = Array.from(e.target.files)
    const newFileNames = newFiles.map((f) => f.name)

    // Check duplicates in selection
    const duplicatesInSelection = newFileNames.filter(
      (name, index) => newFileNames.indexOf(name) !== index
    )
    if (duplicatesInSelection.length > 0) {
      setFileError(`Tệp trùng lặp: ${duplicatesInSelection.join(", ")}`)
      return
    }

    // Check duplicates with already selected
    const selectedFileNames = files.map((f) => f.name)
    const duplicatesWithSelected = newFileNames.filter((name) => selectedFileNames.includes(name))
    if (duplicatesWithSelected.length > 0) {
      setFileError(`Tệp đã chọn: ${duplicatesWithSelected.join(", ")}`)
      return
    }

    // Check duplicates with uploaded
    const uploadedFileNames = existingFiles.map((f) => f.fileName)
    const duplicatesWithUploaded = newFileNames.filter((name) => uploadedFileNames.includes(name))
    if (duplicatesWithUploaded.length > 0) {
      setFileError(`Tệp đã tải lên: ${duplicatesWithUploaded.join(", ")}`)
      return
    }

    // Check max total files
    const totalAfter = existingFiles.length + files.length + newFiles.length
    if (totalAfter > maxTotalFiles) {
      const available = maxTotalFiles - existingFiles.length - files.length
      setFileError(
        `Tối đa ${maxTotalFiles} file. Còn lại: ${available} slot (${existingFiles.length} uploaded, ${files.length} pending)`
      )
      return
    }

    // Validate file types/sizes
    const validation = validateFiles(newFiles)
    if (validation.hasError) {
      setFileError(validation.message)
      return
    }

    setFileError("")
    const merged = [...files, ...newFiles]
    setFiles(merged)
    onFileChange?.(merged)
  }

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index)
    setFiles(updated)
    onFileChange?.(updated)
  }

  return {
    files,
    fileError,
    setFileError,
    handleFileChange,
    removeFile,
  }
}
