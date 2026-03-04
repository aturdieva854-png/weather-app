// import React from 'react'
// import '../style/Button.css'

// interface ButtonProps {
//   children: React.ReactNode
//   onClick: () => void
//   variant?: 'primary' | 'secondary' | 'outline'
//   disabled?: boolean
// }

// const Button: React.FC<ButtonProps> = ({
//   children,
//   onClick,
//   variant = 'primary',
//   disabled = false,
// }): React.ReactElement => {
//   const buttonClasses = `btn btn-${variant}`
//   return (
//     <button
//       className={buttonClasses}
//       onClick={onClick}
//       disabled={disabled}
//     >
//       {children}
//     </button>
//   )
// }

// export default Button