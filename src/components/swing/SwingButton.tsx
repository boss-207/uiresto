import React from 'react';

interface SwingButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'primary' | 'danger';
  className?: string;
  disabled?: boolean;
}

/**
 * Composant SwingButton - Simule un JButton Java Swing
 * Bouton avec effet 3D biseauté
 */
const SwingButton: React.FC<SwingButtonProps> = ({
  children,
  onClick,
  variant = 'default',
  className = '',
  disabled = false
}) => {
  const variantClass = {
    default: 'swing-button',
    primary: 'swing-button-primary',
    danger: 'swing-button-danger'
  }[variant];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${variantClass} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
};

export default SwingButton;
