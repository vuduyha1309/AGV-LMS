"use client"

import { ProfileForm } from "@/app/(dashboard)/components/settings/ProfileForm"
import { ProfileHeader } from "@/app/(dashboard)/components/settings/ProfileHeader"
import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/app/components/ui/card"
import { Form } from "@/app/components/ui/form"
import { Skeleton } from "@/app/components/ui/skeleton"
import { useProfileSettings } from "@/app/hooks/settings"
import { SETTINGS_LABELS } from "@/lib/constants"
import { UserProfile } from "@/lib/types/settings.types"

export function ProfileTab() {
  const {
    form,
    isLoading,
    isSubmitting,
    user,
    onSubmit,
    avatarInputRef,
    avatarPreview,
    isUploadingAvatar,
    handleAvatarClick,
    handleAvatarChange,
  } = useProfileSettings()

  if (isLoading) {
    return (
      <Card className="rounded-2xl">
        <CardHeader className="border-b pb-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
          <Skeleton className="h-24 w-full" />
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Form {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
      >
        <Card className="rounded-2xl border-border py-6 gap-6">
          <CardHeader>
            <ProfileHeader
              user={user as UserProfile}
              avatarPreview={avatarPreview}
              isUploadingAvatar={isUploadingAvatar}
              avatarInputRef={avatarInputRef}
              onAvatarClick={handleAvatarClick}
              onAvatarChange={handleAvatarChange}
            />
          </CardHeader>

          <CardContent className="px-6 py-6">
            <ProfileForm form={form} email={user?.email ?? ""} />
          </CardContent>

          <CardFooter className="flex justify-end bg-muted/30 border-t rounded-b-2xl p-0 px-6 pt-6">
            <Button type="submit" disabled={isSubmitting} className="px-8 font-bold">
              {isSubmitting ? SETTINGS_LABELS.PROFILE.SAVING : SETTINGS_LABELS.PROFILE.SAVE_BUTTON}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  )
}
