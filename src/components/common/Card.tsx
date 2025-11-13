
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`bg-brand-dark-gray shadow-lg rounded-lg p-6 ${className}`}>
      {title && <h3 className="text-xl font-bold text-brand-accent mb-4 border-b border-brand-gray pb-2">{title}</h3>}
      {children}
    </div>
  );
};

export default Card;
