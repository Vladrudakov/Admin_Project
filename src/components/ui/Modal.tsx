import React from 'react';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { IconButton } from './IconButton';
import './Modal.style.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = '540px',
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-root" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{title}</h3>
            {subtitle && <p className="modal-subtitle">{subtitle}</p>}
          </div>
          <IconButton
            icon={faXmark}
            variant="ghost"
            size="sm"
            aria-label="Close"
            onClick={onClose}
          />
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};
