import { VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { Loader2 } from "lucide-react"

export const VerifyLoadingView = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-full bg-primary/20 opacity-75"></div>
        <div className="relative rounded-full bg-card p-4 ring-1 ring-border">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
      <h2 className="text-xl font-bold text-foreground">{VERIFY_EMAIL_UI.LOADING.TITLE}</h2>
      <p className="text-muted-foreground">{VERIFY_EMAIL_UI.LOADING.DESC}</p>
    </div>
  )
}
