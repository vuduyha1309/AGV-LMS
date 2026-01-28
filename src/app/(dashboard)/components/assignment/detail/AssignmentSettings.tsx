"use client"

interface AssignmentSettingsProps {
  canSubmitLate?: boolean
  shouldShuffleQuestions?: boolean
}

export function AssignmentSettings({ shouldShuffleQuestions }: AssignmentSettingsProps) {
  if (shouldShuffleQuestions === undefined) {
    return null
  }

  return (
    <div className="space-y-3 pt-4 border-t border-border">
      <div className="py-2">
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Settings</h3>
      </div>
      <div className="space-y-2 text-sm">
        {shouldShuffleQuestions !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Shuffle Questions:</span>
            <span
              className={`font-semibold ${
                shouldShuffleQuestions ? "text-green-600" : "text-red-600"
              }`}
            >
              {shouldShuffleQuestions ? "Yes" : "No"}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
