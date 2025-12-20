import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg";
  
  const variants = {
    // Primary hover updated to #224D5F (Darker shade of #316B83)
    primary: "bg-brand-primary hover:bg-[#224D5F] text-white shadow-md hover:shadow-lg border border-transparent focus:ring-brand-primary",
    // Secondary remains consistent with brand.green which was updated globally
    secondary: "bg-white border-2 border-brand-green text-brand-green hover:bg-brand-light shadow-sm focus:ring-brand-green",
    ghost: "bg-transparent hover:bg-brand-alt text-brand-secondary",
    outline: "bg-transparent border-2 border-brand-primary text-brand-primary hover:bg-brand-light"
  };

  const sizes = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-4"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};