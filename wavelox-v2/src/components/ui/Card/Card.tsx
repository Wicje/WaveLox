import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-yellow-900 p-6 rounded-lg shadow-glow-white ${className}`}>
      {children}
    </div>
  );
};

export default Card;
