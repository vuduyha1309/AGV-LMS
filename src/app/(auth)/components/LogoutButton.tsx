"use client"

import logout from "@/app/(auth)/data/mutations/logout.mutation"
import styles from "@/app/styles/Home.module.css"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"

export function LogoutButton() {
  const router = useRouter()
  const [logoutMutation] = useMutation(logout)
  return (
    <>
      <button
        className={styles.button}
        onClick={async () => {
          await logoutMutation()
          router.refresh()
        }}
      >
        Logout
      </button>
    </>
  )
}
