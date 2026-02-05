"use client"

import { Clock } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface AssignmentCountdownTimerProps {
  duration: number // in minutes
  startTime?: Date // when the submission/assignment started
  onTimeUp?: () => void
}

export function AssignmentCountdownTimer({
  duration,
  startTime,
  onTimeUp,
}: AssignmentCountdownTimerProps) {
  const [remainingTime, setRemainingTime] = useState<number>(() => {
    if (!startTime) {
      return duration * 60 // convert to seconds
    }
    // Calculate remaining time based on start time
    const elapsed = Math.floor((Date.now() - new Date(startTime).getTime()) / 1000)
    const total = duration * 60
    return Math.max(0, total - elapsed)
  })
  const [isWarning, setIsWarning] = useState(false)
  const onTimeUpRef = useRef(onTimeUp)
  const hasCalledTimeUpRef = useRef(false)

  // Update the ref when onTimeUp changes
  useEffect(() => {
    onTimeUpRef.current = onTimeUp
  }, [onTimeUp])

  // Timer effect
  useEffect(() => {
    if (remainingTime <= 0) {
      // Only call onTimeUp once, not on initial mount
      if (!hasCalledTimeUpRef.current && remainingTime < duration * 60) {
        hasCalledTimeUpRef.current = true
        onTimeUpRef.current?.()
      }
      return
    }

    hasCalledTimeUpRef.current = false // Reset if time is restored

    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        const newTime = prev - 1
        if (newTime === 0 && !hasCalledTimeUpRef.current) {
          hasCalledTimeUpRef.current = true
          onTimeUpRef.current?.()
        }
        return Math.max(0, newTime)
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [remainingTime, duration])

  // Warning effect
  useEffect(() => {
    // Set warning when less than 5 minutes remaining
    setIsWarning(remainingTime < 300)
  }, [remainingTime])

  const minutes = Math.floor(remainingTime / 60)
  const seconds = remainingTime % 60

  const formatTime = (mins: number, secs: number) => {
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold ${
        isWarning
          ? "bg-red-100 text-red-700 border border-red-300"
          : "bg-blue-100 text-blue-700 border border-blue-300"
      }`}
    >
      <Clock className="h-5 w-5" />
      <span className="text-sm">{formatTime(minutes, seconds)}</span>
    </div>
  )
}
