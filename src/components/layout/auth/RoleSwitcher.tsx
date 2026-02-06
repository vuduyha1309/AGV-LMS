import React from "react"

import { ROLE_STUDENT, ROLE_TEACHER } from "@/lib/constants/constants"

type Role = typeof ROLE_STUDENT | typeof ROLE_TEACHER

interface RoleSwitcherProps {
  currentRole: Role
  onChange: (role: Role) => void
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onChange }) => {
  const activeClass = "bg-primary text-white shadow-sm"
  const inactiveClass =
    "bg-gray-100 text-muted-foreground hover:text-foreground font-medium hover:bg-gray-200"

  return (
    <div className="flex  border border-gray-200 rounded-full mb-6">
      <button
        type="button"
        onClick={() => onChange("STUDENT")}
        className={`flex-1 py-1 text-sm rounded-full transition-colors duration-200 ${
          currentRole === "STUDENT" ? activeClass : inactiveClass
        }`}
      >
        Sinh viên
      </button>
      <button
        type="button"
        onClick={() => onChange("TEACHER")}
        className={`flex-1 py-1 text-sm rounded-full transition-colors duration-200 ${
          currentRole === "TEACHER" ? activeClass : inactiveClass
        }`}
      >
        Giảng viên
      </button>
    </div>
  )
}
