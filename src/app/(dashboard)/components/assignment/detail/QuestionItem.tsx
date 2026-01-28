"use client"

import { AnswerDisplay, OptionRenderer } from "@/app/(dashboard)/components/assignment/detail/"
import { useDownloadFile } from "@/app/(dashboard)/hooks/useDownloadFile"
import { FILE_UPLOAD_ICONS, QUESTION_TYPE } from "@/lib/constants"

interface QuestionItemProps {
  index: number
  question: {
    id: string
    question: string | null
    content: unknown
  }
  submittedAnswer: unknown
  submittedFiles?: {
    id?: string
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
  const { downloadingFileId, handleDownloadFile } = useDownloadFile()

  const questionType = getQuestionType(question.content)
  const options = extractOptions(question.content)

  return (
    <div className="p-4 border rounded-[22px] bg-white space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center border-2 border-gray-400 rounded-full text-sm font-semibold text-gray-700">
          {index + 1}
        </span>
        <div className="flex-1 w-full">
          {question.question && (
            <p className="font-medium text-gray-900 mb-3">{question.question}</p>
          )}

          {questionType === "single-choice" && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Lựa chọn</label>
              <div>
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
                  <label className="block text-sm font-medium text-gray-700">
                    Các file đã tải lên:
                  </label>
                  <div className="space-y-1">
                    {submittedFiles.map((file, idx) => {
                      const fileId = file.id || `file-${idx}`
                      return (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <span className="text-sm text-gray-900 truncate">{file.fileName}</span>
                            <span className="text-xs text-gray-500 whitespace-nowrap">
                              ({file.fileSize ? (file.fileSize / 1024 / 1024).toFixed(2) : "0"} MB)
                            </span>
                          </div>
                          <button
                            onClick={() =>
                              handleDownloadFile({
                                id: fileId,
                                fileName: file.fileName,
                                objectKey: file.objectKey,
                              })
                            }
                            disabled={downloadingFileId === fileId}
                            className="ml-2 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium hover:bg-blue-50 px-2 py-1 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {(() => {
                              const DownloadIcon = FILE_UPLOAD_ICONS.DOWNLOAD
                              return <DownloadIcon size={14} />
                            })()}
                            {downloadingFileId === fileId ? "Đang tải..." : "Tải xuống"}
                          </button>
                        </div>
                      )
                    })}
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
