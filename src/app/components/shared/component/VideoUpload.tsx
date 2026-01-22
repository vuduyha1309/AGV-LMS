"use client"

import { Button } from "@/app/components/ui/button"
import { useVideoUpload } from "@/app/hooks/upload"
import { UPLOAD_CONFIG, UPLOAD_MESSAGES } from "@/lib/constants"
import { getEmbedUrl } from "@/lib/helpers/video-embed"
import { cn } from "@/lib/utils"
import { Loader2, Trash2, Upload, Video } from "lucide-react"

interface VideoUploadProps {
  value?: string
  onChange: (url: string) => void
  onRemove?: () => void
  path?: string
  className?: string
  disabled?: boolean
}

export function VideoUpload({
  value,
  onChange,
  onRemove,
  path,
  className,
  disabled = false,
}: VideoUploadProps) {
  const {
    isDragOver,
    previewUrl,
    isUploading,
    error,
    inputRef,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleClick,
    handleInputChange,
    handleRemove,
  } = useVideoUpload({
    initialValue: value,
    path,
    onChange,
    onRemove,
  })

  const isDisabled = disabled || isUploading

  return (
    <div className={cn("space-y-2", className)}>
      <div
        className={cn(
          "relative border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer overflow-hidden",
          "min-h-[200px] flex items-center justify-center",
          isDragOver && "border-primary bg-primary/5",
          !isDragOver && "border-muted-foreground/25 hover:border-primary/50",
          isDisabled && "opacity-50 cursor-not-allowed"
        )}
        onDrop={isDisabled ? undefined : handleDrop}
        onDragOver={isDisabled ? undefined : handleDragOver}
        onDragLeave={isDisabled ? undefined : handleDragLeave}
        onClick={isDisabled ? undefined : handleClick}
      >
        <input
          ref={inputRef}
          type="file"
          accept={UPLOAD_CONFIG.ALLOWED_VIDEO_TYPES.join(",")}
          onChange={handleInputChange}
          className="hidden"
          disabled={isDisabled}
        />

        {isUploading ? (
          <UploadingState />
        ) : previewUrl ? (
          <PreviewState previewUrl={previewUrl} onRemove={handleRemove} />
        ) : (
          <EmptyState />
        )}
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

// Sub-components
function UploadingState() {
  return (
    <div className="flex flex-col items-center gap-3 text-muted-foreground">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <span className="text-sm font-medium">{UPLOAD_MESSAGES.UPLOADING}</span>
    </div>
  )
}

function PreviewState({ previewUrl, onRemove }: { previewUrl: string; onRemove: () => void }) {
  const embedInfo = previewUrl ? getEmbedUrl(previewUrl) : null
  if (!embedInfo) return null
  return (
    <div className="relative w-full h-full min-h-[200px]">
      {embedInfo.type === "iframe" ? (
        <iframe
          src={embedInfo.src}
          className="w-full h-full min-h-[200px] object-contain"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video src={embedInfo.src} controls className="w-full h-full  min-h-[200px] object-contain">
          {UPLOAD_MESSAGES.NOT_AVAILABLE}
        </video>
      )}
      <div className="absolute top-2 right-2">
        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          {UPLOAD_MESSAGES.REMOVE_VIDEO}
        </Button>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 text-muted-foreground p-6">
      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
        <Video className="h-8 w-8" />
      </div>
      <div className="text-center">
        <p className="font-medium">{UPLOAD_MESSAGES.DROP_VIDEO_HERE}</p>
        <p className="text-xs">{UPLOAD_MESSAGES.OR_CLICK_TO_SELECT}</p>
        <p className="text-xs text-muted-foreground/70 mt-1">{UPLOAD_MESSAGES.VIDEO_SIZE_HINT}</p>
      </div>
      <Button type="button" variant="outline" size="sm" className="mt-2">
        <Upload className="h-4 w-4 mr-2" />
        {UPLOAD_MESSAGES.SELECT_VIDEO}
      </Button>
    </div>
  )
}
