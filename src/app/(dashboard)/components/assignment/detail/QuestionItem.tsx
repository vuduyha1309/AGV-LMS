"use client"

import { AnswerDisplay, OptionRenderer } from "@/app/(dashboard)/components/assignment/detail/"
import getPresignedUrlMutation from "@/app/(dashboard)/data/mutations/submission/get-presigned-url.mutation"
import { FILE_UPLOAD_ICONS, QUESTION_TYPE } from "@/lib/constants"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

interface QuestionItemProps {
  index: number
  question: {
    id: string
    question: string | null
    content: unknown
  }
  submittedAnswer: unknown
  submittedFiles?: {
    fileName: string
    objectKey: string
    fileSize?: number | null
    fileType?: string | null
  }[]
}

const getQuestionType = (content: unknown): string | null => {
  if (typeof content === "object" && content !== null && "type" in content) {
    return (content as { type?: string }).type || null
  }
  return null
}

const extractOptions = (content: unknown): unknown[] | null => {
  if (typeof content !== "object" || !content) return null
  const opts = (content as Record<string, unknown>)?.options
  if (!opts) return null

  let options: unknown[] = []
  if (Array.isArray(opts)) {
    options = opts
  } else if (typeof opts === "object") {
    options = Object.values(opts)
  }

  return options.length > 0 ? options : null
}

export function QuestionItem({
  index,
  question,
  submittedAnswer,
  submittedFiles,
}: QuestionItemProps) {
  const [loadingFiles, setLoadingFiles] = useState<Record<string, boolean>>({})
  const [getPresignedUrl] = useMutation(getPresignedUrlMutation)

  const questionType = getQuestionType(question.content)
  const options = extractOptions(question.content)

  const handleDownloadClick = async (fileKey: string, objectKey: string, fileName: string) => {
    setLoadingFiles((prev) => ({ ...prev, [fileKey]: true }))
    try {
      const result = await getPresignedUrl(objectKey)

      const a = document.createElement("a")
      a.href = result.url
      a.download = fileName
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    } catch (error) {
      console.error("Error downloading file:", error)
      alert("Không thể tải file. Vui lòng thử lại.")
    } finally {
      setLoadingFiles((prev) => ({ ...prev, [fileKey]: false }))
    }
  }

  return (
    <div className="p-5 border border-gray-200 rounded-lg bg-white space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-blue text-white rounded-full text-sm font-bold">
          {index + 1}
        </span>
        <div className="flex-1 w-full">
          {question.question && (
            <p className="font-medium text-gray-900 mb-3">{question.question}</p>
          )}

          {questionType === "single-choice" && (
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Các lựa chọn:</p>
              <div className="space-y-2">
                {options ? (
                  <OptionRenderer options={options} submittedAnswer={submittedAnswer} />
                ) : (
                  <p className="text-gray-500 text-sm">Chưa có tùy chọn</p>
                )}
              </div>
            </div>
          )}

          {(questionType === QUESTION_TYPE.FILL_BLANK ||
            (questionType !== QUESTION_TYPE.SINGLE_CHOICE &&
              questionType !== QUESTION_TYPE.FILL_BLANK)) && (
            <>
              <AnswerDisplay answer={submittedAnswer} />

              {submittedFiles && submittedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-gray-700">Các file đã tải lên:</p>
                  <div className="space-y-1">
                    {submittedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-gray-50 p-2 rounded-lg border border-gray-200"
                      >
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="text-sm text-gray-900 truncate">{file.fileName}</span>
                          <span className="text-xs text-gray-500 whitespace-nowrap">
                            ({file.fileSize ? (file.fileSize / 1024 / 1024).toFixed(2) : "0"} MB)
                          </span>
                        </div>
                        <button
                          onClick={() =>
                            handleDownloadClick(`file-${idx}`, file.objectKey, file.fileName)
                          }
                          disabled={loadingFiles[`file-${idx}`]}
                          className="ml-2 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium hover:bg-blue-50 px-2 py-1 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {(() => {
                            const DownloadIcon = FILE_UPLOAD_ICONS.DOWNLOAD
                            return <DownloadIcon size={14} />
                          })()}
                          {loadingFiles[`file-${idx}`] ? "Đang tải..." : "Tải xuống"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
