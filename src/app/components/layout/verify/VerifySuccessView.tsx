import { Button } from "@/app/components/ui/button"
import { VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { ArrowRight, CheckCircle2 } from "lucide-react"

interface VerifySuccessViewProps {
  onGoToLogin: () => void
}

export const VerifySuccessView = ({ onGoToLogin }: VerifySuccessViewProps) => {
  return (
    <div className="flex animate-in fade-in zoom-in flex-col items-center gap-4 duration-300">
      <div className="rounded-full bg-primary/10 p-4">
        <CheckCircle2 className="h-10 w-10 text-primary" />
      </div>
      <h2 className="text-2xl font-bold text-foreground">{VERIFY_EMAIL_UI.SUCCESS.TITLE}</h2>
      <p className="text-muted-foreground">{VERIFY_EMAIL_UI.SUCCESS.DESC}</p>
      <Button
        className="mt-4 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        onClick={onGoToLogin}
        style={{ borderRadius: "calc(var(--radius) - 4px)" }}
      >
        {VERIFY_EMAIL_UI.SUCCESS.BUTTON} <ArrowRight size={16} />
      </Button>
    </div>
  )
}
