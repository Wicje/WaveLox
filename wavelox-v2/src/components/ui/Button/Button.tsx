import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-colors duration-300 hover-zoom';
  const variantClasses = variant === 'primary' 
    ? 'bg-red-500 text-white hover:bg-red-600' 
    : 'bg-white text-black hover:bg-gray-100';

  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
