import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', delay = 0, onClick }) => {
  return (
    <div 
      className={`glass-card rounded-2xl animate-fade-in-up ${className}`}
      style={{ animationDelay: `${delay}s` }}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default GlassCard;