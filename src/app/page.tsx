import getCurrentUser from "@/app/(dashboard)/data/queries/users/queries/getCurrentUser"
import { invoke } from "@/app/blitz-server"
import { CLIENT_AUTH } from "@/lib/constants"
import { UserRole } from "@prisma/client"
import { redirect } from "next/navigation"

export default async function Home() {
  const currentUser = await invoke(getCurrentUser, null)

  if (!currentUser) {
    redirect(CLIENT_AUTH.REDIRECT.LOGIN)
  }

  if (currentUser.role === UserRole.TEACHER) {
    redirect(CLIENT_AUTH.REDIRECT.TEACHER_DASHBOARD)
  } else if (currentUser.role === UserRole.STUDENT) {
    redirect(CLIENT_AUTH.REDIRECT.STUDENT_DASHBOARD)
  }

  redirect(CLIENT_AUTH.REDIRECT.LOGIN)
}
