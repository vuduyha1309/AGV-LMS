"use client"

interface AssignmentTagsViewProps {
  tags?: string[]
}

export function AssignmentTagsView({ tags }: AssignmentTagsViewProps) {
  if (!tags || tags.length === 0) {
    return <span className="text-gray-500">Chưa có</span>
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <a
          key={index}
          href="#"
          onClick={(e) => e.preventDefault()}
          className="inline-block text-gray-600 hover:text-blue-800 hover:underline text-sm font-medium transition-colors"
        >
          #{tag}
        </a>
      ))}
    </div>
  )
}
