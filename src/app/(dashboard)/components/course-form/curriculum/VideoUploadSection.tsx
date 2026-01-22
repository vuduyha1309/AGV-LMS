"use client"

import { VideoUpload } from "@/app/components/shared/component/VideoUpload"
import { Input } from "@/app/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { VIDEO_INPUT_LABELS, VIDEO_INPUT_MODE, VideoInputMode } from "@/lib/constants"
import { Link, Upload } from "lucide-react"

interface VideoUploadSectionProps {
  mode: VideoInputMode
  onModeChange: (mode: VideoInputMode) => void
  videoUrl: string
  onVideoUrlChange: (url: string) => void
}

export function VideoUploadSection({
  mode,
  onModeChange,
  videoUrl,
  onVideoUrlChange,
}: VideoUploadSectionProps) {
  return (
    <Tabs value={mode} onValueChange={(v) => onModeChange(v as VideoInputMode)}>
      <TabsList className="grid w-full grid-cols-2 h-10 bg-muted/50">
        <TabsTrigger
          value={VIDEO_INPUT_MODE.URL}
          className="gap-2 data-[state=active]:bg-background"
        >
          <Link className="h-4 w-4" />
          {VIDEO_INPUT_LABELS.URL_TAB}
        </TabsTrigger>
        <TabsTrigger
          value={VIDEO_INPUT_MODE.UPLOAD}
          className="gap-2 data-[state=active]:bg-background"
        >
          <Upload className="h-4 w-4" />
          {VIDEO_INPUT_LABELS.UPLOAD_TAB}
        </TabsTrigger>
      </TabsList>

      <TabsContent value={VIDEO_INPUT_MODE.URL} className="mt-3">
        <Input
          value={videoUrl}
          onChange={(e) => onVideoUrlChange(e.target.value)}
          placeholder={VIDEO_INPUT_LABELS.URL_PLACEHOLDER}
          className="bg-input/30"
        />
      </TabsContent>

      <TabsContent value={VIDEO_INPUT_MODE.UPLOAD} className="mt-3">
        <VideoUpload value={videoUrl} onChange={onVideoUrlChange} />
      </TabsContent>
    </Tabs>
  )
}
