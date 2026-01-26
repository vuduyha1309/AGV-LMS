// lib/hooks/assignment/useHandleAnswerQuestions.ts

import { useCallback, useEffect, useRef } from "react"

interface Answer {
  questionId: string
  answer: unknown
}

interface FileData {
  questionId: string
  files: File[]
}

interface UseHandleAnswerQuestionsProps {
  initialAnswers?: Answer[]
  onAnswersChange?: (answers: Answer[]) => void
  onFilesChange?: (files: FileData[]) => void
}

export const useHandleAnswerQuestions = ({
  initialAnswers,
  onAnswersChange,
  onFilesChange,
}: UseHandleAnswerQuestionsProps) => {
  const answersRef = useRef<Map<string, unknown>>(new Map())
  const filesRef = useRef<Map<string, File[]>>(new Map())
  const lastInitialAnswersRef = useRef<string>("")

  useEffect(() => {
    if (initialAnswers && initialAnswers.length > 0) {
      const currentDataString = JSON.stringify(initialAnswers)

      if (currentDataString !== lastInitialAnswersRef.current) {
        lastInitialAnswersRef.current = currentDataString
        answersRef.current.clear()
        for (const { questionId, answer } of initialAnswers) {
          answersRef.current.set(questionId, answer)
        }
      }
    }
  }, [initialAnswers])

  const handleAnswerChange = (questionId: string, answer: unknown) => {
    answersRef.current.set(questionId, answer)
    if (onAnswersChange) {
      const answers = Array.from(answersRef.current.entries()).map(([questionId, answer]) => ({
        questionId,
        answer,
      }))
      onAnswersChange(answers)
    }
  }

  const getAnswers = useCallback((): Answer[] => {
    return Array.from(answersRef.current.entries()).map(([questionId, answer]) => ({
      questionId,
      answer,
    }))
  }, [])

  const handleFileChange = (questionId: string, files: File[]) => {
    filesRef.current.set(questionId, files)
    if (onFilesChange) {
      const allFiles = Array.from(filesRef.current.entries()).map(([questionId, files]) => ({
        questionId,
        files,
      }))
      onFilesChange(allFiles)
    }
  }

  const getFiles = useCallback((): FileData[] => {
    return Array.from(filesRef.current.entries()).map(([questionId, files]) => ({
      questionId,
      files,
    }))
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const windowObj = window as {
        getAnswers?: typeof getAnswers
        getFiles?: typeof getFiles
      }
      windowObj.getAnswers = getAnswers
      windowObj.getFiles = getFiles
    }
  }, [getAnswers, getFiles])

  return {
    handleAnswerChange,
    getAnswers,
    handleFileChange,
    getFiles,
  }
}
