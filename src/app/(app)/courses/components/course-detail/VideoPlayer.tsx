import { Play } from "lucide-react"
import type { Lesson } from "@/lib/types/course"

interface VideoPlayerProps {
  lesson: Lesson
  onPlay?: () => void
  placeholder?: string
}

export default function VideoPlayer({
  onPlay,
  placeholder = "Nhấn để phát bài học",
}: VideoPlayerProps) {
  return (
    <div
      onClick={onPlay}
      className="bg-black rounded-lg aspect-video flex items-center justify-center mb-6 cursor-pointer hover:bg-gray-900 transition"
    >
      <div className="text-center">
        <div className="w-20 h-20 rounded-full border-4 border-blue-500 flex items-center justify-center mx-auto mb-4">
          <Play size={32} className="text-blue-500 fill-blue-500" />
        </div>
        <p className="text-white text-sm">{placeholder}</p>
      </div>
    </div>
  )
}
