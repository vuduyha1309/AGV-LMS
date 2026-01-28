"use client"

interface RubricItem {
  title: string
  points: number
  description?: string
}

interface AssignmentContentProps {
  description?: string | null
  instructions?: string | null
  rubric?: unknown
}

export function AssignmentContent({ description, instructions, rubric }: AssignmentContentProps) {
  const renderRubric = () => {
    if (!rubric) return null

    // If rubric is a string, display as is
    if (typeof rubric === "string") {
      return (
        <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap bg-gray-50 p-3 rounded border border-gray-200">
          {rubric}
        </div>
      )
    }

    // If rubric is an array of items
    if (Array.isArray(rubric)) {
      return (
        <div className="space-y-3">
          {(rubric as RubricItem[]).map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Tiêu chí {index + 1}
                  </label>
                </div>
                <p className="text-sm font-semibold text-foreground ml-8">{item.title}</p>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Số điểm
                  </label>
                  <p className="text-sm font-bold text-blue-600 mt-1">{item.points} điểm</p>
                </div>
                {item.description && (
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Mô tả
                    </label>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )
    }

    return (
      <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap bg-gray-50 p-3 rounded border border-gray-200">
        {JSON.stringify(rubric, null, 2)}
      </div>
    )
  }

  return (
    <>
      {description && (
        <div className="space-y-2 pt-4 border-t border-border">
          <div className="py-2">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">
              Description
            </h3>
          </div>
          <p className="text-sm text-foreground leading-relaxed">{description}</p>
        </div>
      )}

      {instructions && (
        <div className="space-y-2 pt-4 border-t border-border">
          <div className="py-2">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">
              Instructions
            </h3>
          </div>
          <p className="text-sm text-foreground leading-relaxed">{instructions}</p>
        </div>
      )}

      {rubric && (
        <div className="space-y-2 pt-4 border-t border-border">
          <div className="py-2">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Rubric</h3>
          </div>
          {renderRubric()}
        </div>
      )}
    </>
  )
}
