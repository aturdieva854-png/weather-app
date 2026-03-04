// import React from 'react'
// import Button from './Button'
// import '../style/CardActions.css'

// interface CardActionsProps {
//   primaryButtonText: string
//   onPrimaryClick: () => void
//   secondaryButtonText?: string
//   onSecondaryClick?: () => void
// }

// const CardActions: React.FC<CardActionsProps> = ({
//   primaryButtonText,
//   onPrimaryClick,
//   secondaryButtonText,
//   onSecondaryClick,
// }): React.ReactElement => {
//   return (
//     <div className="card-actions">
//       <Button disabled onClick={onPrimaryClick}>{primaryButtonText} 678</Button>
//       {secondaryButtonText && onSecondaryClick && (
//         <Button onClick={onSecondaryClick} variant="outline">
//           {secondaryButtonText}
//         </Button>
//       )}
//     </div>
//   )
// }

// export default CardActions