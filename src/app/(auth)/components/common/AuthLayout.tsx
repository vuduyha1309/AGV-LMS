import React from "react"

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] flex flex-col items-center justify-center p-4">
      {/* Main Card */}
      <div className="w-full max-w-[448px] bg-white rounded-2xl shadow-xl p-8 md:p-10">
        {children}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-xs text-gray-400 font-medium">
        © 2025 AGV Academy. All rights reserved.
      </div>
    </div>
  )
}
