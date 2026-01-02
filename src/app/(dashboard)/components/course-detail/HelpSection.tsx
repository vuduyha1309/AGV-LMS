import { MessageCircle } from "lucide-react"

interface HelpSectionProps {
  title?: string
  description?: string
  buttonLabel?: string
  onButtonClick?: () => void
}

export default function HelpSection({
  title = "Cần trợ giúp?",
  description = "Bị mắc kẹt ở bài học này? Kiểm tra phần Q&A để xem những người khác đã hỏi gì.",
  buttonLabel = "Xem thảo luận",
  onButtonClick,
}: HelpSectionProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-6 text-white mt-6">
      <h3 className="font-semibold mb-2 flex items-center gap-2">
        <MessageCircle size={20} />
        {title}
      </h3>
      <p className="text-sm text-gray-300 mb-4">{description}</p>
      <button
        onClick={onButtonClick}
        className="w-full bg-transparent border border-gray-400 hover:border-white rounded-full py-2 text-sm font-medium transition"
      >
        {buttonLabel}
      </button>
    </div>
  )
}
