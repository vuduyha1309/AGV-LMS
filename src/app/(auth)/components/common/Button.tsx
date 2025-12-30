import React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  fullWidth?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  fullWidth = false,
  ...props
}) => {
  return (
    <button
      className={`
        ${fullWidth ? "w-full" : ""}
        flex justify-center items-center
        bg-blue-600 hover:bg-blue-700 text-white font-semibold
        py-3 px-4 rounded-xl transition-all duration-200
        shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
