"use client"

import { Button } from "@/app/components/ui/button"
import { useImageUpload } from "@/app/hooks/upload"
import { UPLOAD_CONFIG, UPLOAD_MESSAGES } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react"
import Image from "next/image"

interface ImageUploadProps {
  value?: string
  onChange: (url: string) => void
  onRemove?: () => void
  path?: string
  className?: string
  disabled?: boolean
}

export function ImageUpload({
  value,
  onChange,
  onRemove,
  path,
  className,
  disabled = false,
}: ImageUploadProps) {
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
  } = useImageUpload({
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
          accept={UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES.join(",")}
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
  return (
    <div className="relative w-full h-full min-h-[200px]">
      <Image
        src={previewUrl}
        alt="Preview"
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-foreground/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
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
          {UPLOAD_MESSAGES.REMOVE_IMAGE}
        </Button>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 text-muted-foreground p-6">
      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
        <ImageIcon className="h-8 w-8" />
      </div>
      <div className="text-center">
        <p className="font-medium">{UPLOAD_MESSAGES.DROP_IMAGE_HERE}</p>
        <p className="text-xs">{UPLOAD_MESSAGES.OR_CLICK_TO_SELECT}</p>
      </div>
      <Button type="button" variant="outline" size="sm" className="mt-2">
        <Upload className="h-4 w-4 mr-2" />
        {UPLOAD_MESSAGES.SELECT_IMAGE}
      </Button>
    </div>
  )
}
