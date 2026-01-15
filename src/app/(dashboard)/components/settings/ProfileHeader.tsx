"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { UPLOAD_CONFIG } from "@/lib/constants"
import { UserProfile } from "@/lib/types/settings.types"
import { Camera, Loader2 } from "lucide-react"

interface ProfileHeaderProps {
  user: UserProfile | null
  avatarPreview: string | null
  isUploadingAvatar: boolean
  avatarInputRef: React.RefObject<HTMLInputElement | null>
  onAvatarClick: () => void
  onAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function ProfileHeader({
  user,
  avatarPreview,
  isUploadingAvatar,
  avatarInputRef,
  onAvatarClick,
  onAvatarChange,
}: ProfileHeaderProps) {
  const getInitials = (name: string | null) => {
    if (!name) return "?"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="flex flex-row items-center gap-4 border-b pb-6 px-6">
      {/* Avatar with camera button */}
      <div className="relative group">
        <Avatar className="h-24 w-24 ring-4 ring-background shadow-xl">
          <AvatarImage src={avatarPreview ?? user?.image ?? undefined} />
          <AvatarFallback className="text-2xl font-bold">
            {getInitials(user?.name ?? null)}
          </AvatarFallback>
        </Avatar>

        {/* Hidden file input */}
        <input
          ref={avatarInputRef}
          type="file"
          accept={UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES.join(",")}
          onChange={onAvatarChange}
          className="hidden"
        />

        {/* Camera button */}
        <Button
          type="button"
          size="icon"
          onClick={onAvatarClick}
          disabled={isUploadingAvatar}
          className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-lg border-2 border-background group-hover:scale-110 transition-transform"
        >
          {isUploadingAvatar ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Camera className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* User info */}
      <div>
        <h3 className="text-xl font-medium">{user?.name ?? "Loading..."}</h3>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary" className="font-bold text-[10px] uppercase tracking-wider">
            {user?.role ?? "USER"}
          </Badge>
          <span className="text-xs text-muted-foreground">{user?.email}</span>
        </div>
      </div>
    </div>
  )
}
