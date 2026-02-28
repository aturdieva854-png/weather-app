import React from 'react'
import '../style/Icon.css'

interface IconProps {
  name: string
  size?: 'small' | 'medium' | 'large'
  color?: string
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 'medium',
  color,
}): React.ReactElement => {
  const iconClasses = `fa-solid ${name} icon-${size}`
  return <i className={iconClasses} style={{ color }}></i>
}

export default Icon