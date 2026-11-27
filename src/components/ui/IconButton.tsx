import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import './IconButton.style.css';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconDefinition;
  label?: string;
  variant?: 'default' | 'primary' | 'danger' | 'warning' | 'success' | 'ghost';
  size?: 'sm' | 'md';
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  label,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}) => {
  return (
    <button
      type="button"
      className={`icon-button-root variant-${variant} size-${size} ${
        label ? 'with-label' : 'icon-only'
      } ${className}`}
      {...props}
    >
      <FontAwesomeIcon icon={icon} className="btn-fa-icon" />
      {label && <span>{label}</span>}
    </button>
  );
};
