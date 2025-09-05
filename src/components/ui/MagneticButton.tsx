'use client';

import { forwardRef } from 'react';
import { useMagneticEffect } from '@/hooks/useMouseInteraction';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magneticStrength?: number;
}

const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, className, variant = 'primary', size = 'md', magneticStrength = 0.3, ...props }, ref) => {
    const magneticRef = useMagneticEffect(magneticStrength);

    const variantStyles = {
      primary: 'bg-gradient-to-r from-accent-500 to-primary-600 hover:from-accent-600 hover:to-primary-700 text-white shadow-lg hover:shadow-accent-500/25',
      secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 backdrop-blur-sm',
      ghost: 'bg-transparent hover:bg-white/10 text-white border border-transparent hover:border-white/20'
    };

    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    };

    return (
      <button
        ref={(node) => {
          magneticRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn(
          // Base styles
          'relative overflow-hidden rounded-full font-medium transition-all duration-300 ease-out',
          'transform-gpu will-change-transform',
          'focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:ring-offset-2 focus:ring-offset-transparent',
          // Variant styles
          variantStyles[variant],
          // Size styles
          sizeStyles[size],
          // Animation classes
          'group hover:animate-glow',
          className
        )}
        {...props}
      >
        {/* Background overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
        
        {/* Content */}
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
        
        {/* Ripple effect */}
        <div className="absolute inset-0 rounded-full opacity-0 group-active:opacity-100 group-active:animate-ping bg-white/20 transition-opacity duration-150" />
      </button>
    );
  }
);

MagneticButton.displayName = 'MagneticButton';

export default MagneticButton;
