import { Language, Timezone, UserRole } from "@prisma/client"

export interface UserProfile {
  id: string
  name: string | null
  email: string
  image: string | null
  role: UserRole
  bio: string | null
  timezone: Timezone
  language: Language
}
