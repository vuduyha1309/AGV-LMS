import React from "react"

export type Role = "STUDENT" | "TEACHER"

interface RoleSwitcherProps {
  currentRole: Role
  onChange: (role: Role) => void
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onChange }) => {
  const activeClass = "bg-white text-gray-900 shadow-sm font-semibold"
  const inactiveClass = "text-gray-500 hover:text-gray-700 font-medium"

  return (
    <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
      <button
        type="button"
        onClick={() => onChange("STUDENT")}
        className={`flex-1 py-2 text-sm rounded-lg transition-all duration-200 ${
          currentRole === "STUDENT" ? activeClass : inactiveClass
        }`}
      >
        Sinh viên
      </button>
      <button
        type="button"
        onClick={() => onChange("TEACHER")}
        className={`flex-1 py-2 text-sm rounded-lg transition-all duration-200 ${
          currentRole === "TEACHER" ? activeClass : inactiveClass
        }`}
      >
        Giảng viên
      </button>
    </div>
  )
}
