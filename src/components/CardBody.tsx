import React from 'react'
import Icon from './Icon'
import '../style/CardBody.css'

interface CardBodyProps {
  iconName: string
  subTitle: string
  description: string
}

const CardBody: React.FC<CardBodyProps> = ({
  iconName,
  subTitle,
  description,
}): React.ReactElement => {
  return (
    <div className="card-body">
      <div className="card-body-icon-wrapper">
        <Icon name={iconName} size="large" color="#007bff" />
      </div>
      <h3 className="card-body-subtitle">{subTitle}</h3>
      <p className="card-body-description">{description}</p>
    </div>
  )
}

export default CardBody