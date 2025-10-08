
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => (
  <div className={`bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden p-6 hover:shadow-lg transition-shadow duration-300 ${className}`}>
    {children}
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-semibold text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantClasses = variant === 'primary' 
    ? 'bg-coral-accent hover:bg-opacity-90 focus:ring-coral-accent'
    : 'bg-teal-primary hover:bg-opacity-90 focus:ring-teal-primary';
  
  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  );
};


interface ProgressBarProps {
    progress: number;
    className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, className }) => {
    const validProgress = Math.min(100, Math.max(0, progress));
    return (
        <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 ${className}`}>
            <div 
                className="bg-coral-accent h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${validProgress}%` }}
            ></div>
        </div>
    );
};
