import React from 'react';
import './Button.css';

const Button = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`enhanced-btn enhanced-btn-${variant} ${className}`}
      onClick={onClick}
      {...props}
    >
      <span className="enhanced-btn-inner">
        {children}
      </span>
    </button>
  );
};

export default Button;
