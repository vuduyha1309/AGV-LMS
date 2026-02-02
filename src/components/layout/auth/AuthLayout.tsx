import React from "react"

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-muted/40 flex flex-col items-center justify-center p-4">
      {/* Main Card */}
      <div className="w-full max-w-[448px] bg-card rounded-2xl shadow-xs border border-border p-8 md:p-10">
        {children}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-xs text-muted-foreground font-medium">
        © 2025 AGV Academy. All rights reserved.
      </div>
    </div>
  )
}
