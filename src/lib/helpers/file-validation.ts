import { ALLOWED_FILE_EXTENSIONS, MAX_FILE_SIZE } from "@/lib/constants/document-upload"

export interface FileValidationError {
  hasError: boolean
  message: string
}

export const validateFileType = (file: File): FileValidationError => {
  const fileExtension = "." + file.name.split(".").pop()?.toLowerCase()
  if (!ALLOWED_FILE_EXTENSIONS.includes(fileExtension)) {
    return {
      hasError: true,
      message: `Định dạng tệp không được phép: ${file.name}. Chỉ cho phép: PDF, DOC, DOCX, TXT, ZIP`,
    }
  }
  return { hasError: false, message: "" }
}

export const validateFileSize = (file: File): FileValidationError => {
  if (file.size > MAX_FILE_SIZE) {
    return {
      hasError: true,
      message: `Tệp quá lớn: ${file.name}. Tối đa 10MB cho mỗi tệp.`,
    }
  }
  return { hasError: false, message: "" }
}

export const validateFiles = (files: File[]): FileValidationError => {
  const invalidTypeFiles = files.filter((file) => validateFileType(file).hasError)
  if (invalidTypeFiles.length > 0) {
    return {
      hasError: true,
      message: `Định dạng tệp không được phép: ${invalidTypeFiles
        .map((f) => f.name)
        .join(", ")}. Chỉ cho phép: PDF, DOC, DOCX, TXT, ZIP`,
    }
  }

  // Validate file sizes
  const oversizeFiles = files.filter((file) => validateFileSize(file).hasError)
  if (oversizeFiles.length > 0) {
    return {
      hasError: true,
      message: `Tệp quá lớn: ${oversizeFiles
        .map((f) => f.name)
        .join(", ")}. Tối đa 10MB cho mỗi tệp.`,
    }
  }

  return { hasError: false, message: "" }
}
