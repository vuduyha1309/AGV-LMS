"use client"

import { AUTOSAVE_CONFIG, SAVE_STATUS_OPTIONS } from "@/lib/constants"
import { SaveStatus } from "@/lib/types/autosave.types"
import { useCallback, useEffect, useRef, useState } from "react"

interface UseAutoSaveOptions<T> {
  data: T
  onSave: (data: T) => Promise<void>
  debounceMs?: number
  enabled?: boolean
}

interface UseAutoSaveReturn {
  saveStatus: SaveStatus
  lastSavedAt: Date | null
  saveNow: () => Promise<void>
  error: Error | null
}

/**
 * Generic auto-save hook with debounce.
 * Automatically saves data after a delay when it changes.
 */
export function useAutoSave<T>({
  data,
  onSave,
  debounceMs = AUTOSAVE_CONFIG.DEBOUNCE_MS,
  enabled = true,
}: UseAutoSaveOptions<T>): UseAutoSaveReturn {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>(SAVE_STATUS_OPTIONS.idle as SaveStatus)
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null)
  const [error, setError] = useState<Error | null>(null)

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)
  const lastDataRef = useRef<string>("")
  const isMountedRef = useRef(true)

  // Track mounted state
  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const save = useCallback(async () => {
    if (!enabled || !isMountedRef.current) return

    const dataString = JSON.stringify(data)
    if (dataString === lastDataRef.current) {
      return // No changes
    }

    setSaveStatus(SAVE_STATUS_OPTIONS.saving as SaveStatus)
    setError(null)

    try {
      await onSave(data)
      if (isMountedRef.current) {
        lastDataRef.current = dataString
        setSaveStatus(SAVE_STATUS_OPTIONS.saved as SaveStatus)
        setLastSavedAt(new Date())
      }
    } catch (err) {
      if (isMountedRef.current) {
        setSaveStatus(SAVE_STATUS_OPTIONS.error as SaveStatus)
        setError(err instanceof Error ? err : new Error("Unknown error"))
      }
    }
  }, [data, onSave, enabled])

  const saveNow = useCallback(async () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
      debounceTimerRef.current = null
    }
    await save()
  }, [save])

  // Debounced save on data change
  useEffect(() => {
    if (!enabled) return

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = setTimeout(() => {
      void save()
    }, debounceMs)

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [data, enabled, save, debounceMs])

  // Save on unmount/tab close
  useEffect(() => {
    const handleBeforeUnload = () => {
      void save()
    }

    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload)
    }
  }, [save])

  return {
    saveStatus,
    lastSavedAt,
    saveNow,
    error,
  }
}
