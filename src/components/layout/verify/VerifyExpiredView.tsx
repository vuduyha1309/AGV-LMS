import { VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { Clock } from "lucide-react"
import Link from "next/link"

export const VerifyExpiredView = () => {
  return (
    <div className="flex animate-in fade-in slide-in-from-bottom-4 flex-col items-center gap-4 duration-300">
      <div className="rounded-full bg-destructive/10 p-4">
        <Clock className="h-10 w-10 text-destructive" />
      </div>
      <h2 className="text-xl font-bold text-foreground">{VERIFY_EMAIL_UI.EXPIRED.TITLE}</h2>
      <div
        className="bg-destructive/5 border border-destructive/20 px-4 py-3 text-sm text-destructive font-medium"
        style={{ borderRadius: "var(--radius)" }}
      >
        {VERIFY_EMAIL_UI.EXPIRED.ALERT}
      </div>
      <div className="text-sm text-muted-foreground mt-2">
        {VERIFY_EMAIL_UI.EXPIRED.INSTRUCTION}
      </div>
      <Link
        href={VERIFY_EMAIL_UI.ROUTES.HOME}
        className="mt-2 text-sm font-medium text-primary hover:underline hover:text-primary/80"
      >
        {VERIFY_EMAIL_UI.COMMON.BACK_HOME}
      </Link>
    </div>
  )
}
