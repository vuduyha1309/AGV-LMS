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
    <Button
      className={`
        ${fullWidth ? "w-full" : ""}
        flex justify-center items-center gap-[6px]
        bg-[var(--btn-bg-custom)] 
        text-primary-foreground 
        rounded-[30px]
        h-[44px]      
        px-[12px]     
        text-[14px] 
        font-medium   
        hover:opacity-90 transition-opacity transition-shadow duration-200
        shadow-md shadow-primary/25 hover:shadow-lg
        focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-1
        disabled:opacity-70 disabled:cursor-not-allowed
        
        ${className}
      `}
      {...props}
    >
      {children}
    </Button>
  )
}
