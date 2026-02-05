import updateProfile from "@/app/(dashboard)/data/mutations/setting/update-profile.mutation"
import getCurrentUser from "@/app/(dashboard)/data/queries/users/get-current-user.query"
import {
  UpdateProfileInput,
  UpdateProfileSchema,
} from "@/app/(dashboard)/data/schema/settings.schema"
import { SETTINGS_LABELS, UPLOAD_CONFIG } from "@/lib/constants"
import { useUploadImage } from "@/lib/hooks/upload"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCallback, useEffect, useRef, useState } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { toast } from "sonner"

interface UseProfileSettingsReturn {
  form: UseFormReturn<UpdateProfileInput>
  isLoading: boolean
  isSubmitting: boolean
  user: Awaited<ReturnType<typeof getCurrentUser>>
  onSubmit: () => void
  // Avatar upload
  avatarInputRef: React.RefObject<HTMLInputElement | null>
  avatarPreview: string | null
  isUploadingAvatar: boolean
  handleAvatarClick: () => void
  handleAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function useProfileSettings(): UseProfileSettingsReturn {
  const [user, { isLoading, refetch }] = useQuery(getCurrentUser, null, { suspense: false })
  const [updateProfileMutation, { isPending: isSubmitting }] = useMutation(updateProfile)

  // Avatar upload state
  const avatarInputRef = useRef<HTMLInputElement | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const { upload, isUploading: isUploadingAvatar } = useUploadImage()

  const form = useForm<UpdateProfileInput>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: {
      name: "",
      bio: "",
      timezone: "ASIA_HO_CHI_MINH",
      language: "VI",
      image: "",
    },
  })

  // Populate form when user data loads
  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name ?? "",
        bio: user.bio ?? "",
        timezone: user.timezone,
        language: user.language,
        image: user.image ?? "",
      })
      setAvatarPreview(user.image ?? null)
    }
  }, [user, form])

  // Avatar handlers
  const handleAvatarClick = useCallback(() => {
    avatarInputRef.current?.click()
  }, [])

  const handleAvatarChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return

      // Validate file type
      const allowedTypes: string[] = [...UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES]
      if (!allowedTypes.includes(file.type)) {
        toast.error("Loại file không được hỗ trợ")
        return
      }

      // Validate file size
      if (file.size > UPLOAD_CONFIG.MAX_IMAGE_SIZE) {
        toast.error("File quá lớn (tối đa 5MB)")
        return
      }

      // Create preview
      const reader = new FileReader()
      reader.onload = (event) => {
        setAvatarPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      const result = await upload(file, "avatars")
      if (result.success && result.url) {
        form.setValue("image", result.url)
      } else {
        setAvatarPreview(user?.image ?? null)
        toast.error("Lỗi upload ảnh")
      }
    },
    [upload, form, user]
  )

  const handleSubmit = useCallback(
    async (values: UpdateProfileInput) => {
      try {
        await updateProfileMutation(values)
        toast.success(SETTINGS_LABELS.PROFILE.SUCCESS)
        await refetch()
      } catch (error) {
        console.error("Update profile error:", error)
        toast.error(SETTINGS_LABELS.PROFILE.ERROR)
      }
    },
    [updateProfileMutation, refetch]
  )

  const onSubmit = useCallback(() => {
    form.handleSubmit(handleSubmit)()
  }, [form, handleSubmit])

  return {
    form,
    isLoading,
    isSubmitting,
    user: user ?? null,
    onSubmit,
    // Avatar upload
    avatarInputRef,
    avatarPreview,
    isUploadingAvatar,
    handleAvatarClick,
    handleAvatarChange,
  }
}
