import React from 'react';
import CardHeader from './CardHeader';
import CardBody from './CardBody';
import CardActions from './CardActions';
import '../style/Card.css'; // Основные стили для самой карточки

interface CardProps {
  cardTitle: string;
  iconName: string;
  bodySubTitle: string;
  bodyDescription: string;
  primaryButtonText: string;
  onPrimaryAction: () => void;
  secondaryButtonText?: string;
  onSecondaryAction?: () => void;
}

const Card: React.FC<CardProps> = ({
  cardTitle,
  iconName,
  bodySubTitle,
  bodyDescription,
  primaryButtonText,
  onPrimaryAction,
  secondaryButtonText,
  onSecondaryAction,
}) => {
  return (
    <div className="card">
      <CardHeader title={cardTitle} />
      <CardBody
        iconName={iconName}
        subTitle={bodySubTitle}
        description={bodyDescription}
      />
      <CardActions
        primaryButtonText={primaryButtonText}
        onPrimaryClick={onPrimaryAction}
        secondaryButtonText={secondaryButtonText}
        onSecondaryClick={onSecondaryAction}
      />
    </div>
  );
};

export default Card;