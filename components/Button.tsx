import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-3 px-6 rounded-xl font-display text-lg transition-transform active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-christmas-red text-white hover:bg-christmas-darkRed border-b-4 border-christmas-darkRed",
    secondary: "bg-christmas-green text-white hover:bg-christmas-darkGreen border-b-4 border-christmas-darkGreen",
    outline: "bg-transparent border-2 border-christmas-gold text-christmas-gold hover:bg-christmas-gold/10"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};