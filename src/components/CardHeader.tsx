import React from 'react'
import '../style/CardHeader.css'

interface CardHeaderProps {
  title: string
}

const CardHeader: React.FC<CardHeaderProps> = ({ title }): React.ReactElement => {
  return (
    <div className="card-header">
      <h2 className="card-header-title">{title}</h2>
    </div>
  )
}

export default CardHeader