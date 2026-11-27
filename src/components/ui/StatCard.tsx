import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import './StatCard.style.css';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: IconDefinition;
  accentColor: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  accentColor,
  onClick,
}) => {
  return (
    <div
      className={`stat-card-root ${onClick ? 'clickable' : ''}`}
      onClick={onClick}
    >
      <div className="stat-top">
        <span className="stat-label">{title}</span>
        <div
          className="stat-icon"
          style={{
            backgroundColor: `${accentColor}16`,
            color: accentColor,
          }}
        >
          <FontAwesomeIcon icon={icon} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-subtitle">{subtitle}</div>
    </div>
  );
};
