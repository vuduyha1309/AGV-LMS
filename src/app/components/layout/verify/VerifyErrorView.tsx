import { VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { XCircle } from "lucide-react"
import Link from "next/link"

interface VerifyErrorViewProps {
  message: string
}

export const VerifyErrorView = ({ message }: VerifyErrorViewProps) => {
  return (
    <div className="flex animate-in shake flex-col items-center gap-4 duration-300">
      <div className="rounded-full bg-destructive/10 p-4">
        <XCircle className="h-10 w-10 text-destructive" />
      </div>
      <h2 className="text-xl font-bold text-destructive">{VERIFY_EMAIL_UI.ERROR.TITLE}</h2>
      <div className="rounded-md bg-destructive/10 px-4 py-2 text-sm text-destructive font-medium">
        {message}
      </div>
      <p className="text-sm text-muted-foreground">{VERIFY_EMAIL_UI.ERROR.DESC}</p>
      <Link
        href={VERIFY_EMAIL_UI.ROUTES.HOME}
        className="mt-2 text-sm font-medium text-primary hover:underline hover:text-primary/80"
      >
        {VERIFY_EMAIL_UI.COMMON.BACK_HOME}
      </Link>
    </div>
  )
}
