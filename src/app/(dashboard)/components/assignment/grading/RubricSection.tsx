"use client"

interface RubricItem {
  id: string
  title: string
  description: string
  points: number
}

interface RubricSectionProps {
  rubric?: unknown
}

export function RubricSection({ rubric }: RubricSectionProps) {
  let rubricItems: RubricItem[] = []

  if (rubric) {
    if (typeof rubric === "string") {
      rubricItems = JSON.parse(rubric)
    } else if (Array.isArray(rubric)) {
      rubricItems = rubric
    }
    // Ignore parse errors
  }

  if (rubricItems.length === 0) {
    return null
  }

  return (
    <div className="border-t border-gray-200 pt-6">
      <h3 className="text-sm font-bold text-gray-900 mb-4">Tiêu chí đánh giá</h3>
      <div className="space-y-3">
        {rubricItems.map((item) => (
          <div key={item.id} className="border-l-4 border-primary pl-4 py-2 space-y-2">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div>
                  <span className="text-xs font-bold text-gray-600 uppercase">Tên tiêu chí</span>
                  <h4 className="font-semibold text-foreground border border-gray-200 rounded-lg p-3 mt-1">
                    {item.title}
                  </h4>
                </div>
              </div>
              <div className="text-right whitespace-nowrap">
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded text-sm font-semibold">
                  {item.points} điểm
                </span>
              </div>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-600 uppercase">Mô tả</span>
              <p className="text-sm text-foreground mt-1 border border-gray-200 rounded-lg p-3">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
