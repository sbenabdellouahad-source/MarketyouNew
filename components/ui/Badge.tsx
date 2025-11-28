import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'accent' | 'primary' | 'success';
  className?: string;
}

export default function Badge({ children, variant = 'accent', className = '' }: BadgeProps) {
  const variantClasses = {
    accent: 'bg-accent-100 text-accent-800 border-accent-300',
    primary: 'bg-primary-100 text-primary-800 border-primary-300',
    success: 'bg-green-100 text-green-800 border-green-300',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}
