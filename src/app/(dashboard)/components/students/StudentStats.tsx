"use client"

const formatTimeAgo = (dateString: Date | string | null) => {
  if (!dateString) return "Chưa hoạt động"
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return "Vừa xong"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} phút trước`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} giờ trước`
  return `${Math.floor(diffInSeconds / 86400)} ngày trước`
}

export const ProgressBar = ({ progress }: { progress: number }) => {
  return (
    <div className="flex flex-col gap-1 w-[120px]">
      <span className="text-xs font-bold text-foreground">{progress}%</span>
      <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export const TimeAgoBadge = ({ date }: { date: Date | string | null }) => {
  return <span className="text-sm text-muted-foreground font-medium">{formatTimeAgo(date)}</span>
}
