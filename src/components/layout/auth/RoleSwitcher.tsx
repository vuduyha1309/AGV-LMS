import React from "react"

import { ROLE_STUDENT, ROLE_TEACHER } from "@/lib/constants/constants"

type Role = typeof ROLE_STUDENT | typeof ROLE_TEACHER

interface RoleSwitcherProps {
  currentRole: Role
  onChange: (role: Role) => void
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onChange }) => {
  const activeClass = "bg-background text-foreground shadow-sm font-semibold ring-1 ring-border"
  const inactiveClass =
    "text-muted-foreground hover:text-foreground font-medium hover:bg-background/50"

  return (
    <div className="flex bg-muted p-1 rounded-xl mb-6">
      <button
        type="button"
        onClick={() => onChange("STUDENT")}
        className={`flex-1 py-2 text-sm rounded-lg transition-colors duration-200 ${
          currentRole === "STUDENT" ? activeClass : inactiveClass
        }`}
      >
        Sinh viên
      </button>
      <button
        type="button"
        onClick={() => onChange("TEACHER")}
        className={`flex-1 py-2 text-sm rounded-lg transition-colors duration-200 ${
          currentRole === "TEACHER" ? activeClass : inactiveClass
        }`}
      >
        Giảng viên
      </button>
    </div>
  )
}
