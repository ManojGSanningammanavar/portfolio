'use client';

import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { cn, prefersReducedMotion } from '@/lib/utils';

interface AnimatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

interface AnimatedTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export function AnimatedInput({ 
  label, 
  error, 
  icon, 
  className, 
  ...props 
}: AnimatedInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const label = labelRef.current;
    const border = borderRef.current;
    const iconEl = iconRef.current;

    if (isFocused || hasValue) {
      // Label moves up and shrinks
      if (label) {
        gsap.to(label, {
          y: -28,
          scale: 0.85,
          color: '#8b5cf6',
          duration: 0.3,
          ease: "power2.out"
        });
      }
      
      // Border expands
      if (border) {
        gsap.to(border, {
          width: '100%',
          duration: 0.4,
          ease: "power2.out"
        });
      }

      // Icon animates
      if (iconEl && isFocused) {
        gsap.to(iconEl, {
          scale: 1.1,
          rotate: 5,
          duration: 0.3,
          ease: "back.out(1.7)"
        });
      }
    } else {
      // Label moves back down
      if (label) {
        gsap.to(label, {
          y: 0,
          scale: 1,
          color: '#9ca3af',
          duration: 0.3,
          ease: "power2.out"
        });
      }
      
      // Border contracts
      if (border) {
        gsap.to(border, {
          width: '0%',
          duration: 0.3,
          ease: "power2.out"
        });
      }

      // Icon returns to normal
      if (iconEl) {
        gsap.to(iconEl, {
          scale: 1,
          rotate: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  }, [isFocused, hasValue]);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    setHasValue(e.target.value.length > 0);
    props.onBlur?.(e);
  };

  return (
    <div className="relative">
      <div className="relative">
        {/* Icon */}
        {icon && (
          <div 
            ref={iconRef}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10"
          >
            {icon}
          </div>
        )}

        {/* Input */}
        <input
          ref={inputRef}
          className={cn(
            "w-full bg-white/5 border border-white/20 rounded-2xl py-4 px-4 text-white placeholder-transparent",
            "focus:outline-none focus:border-accent-500/50 focus:bg-white/10",
            "transition-all duration-300 ease-out",
            icon ? "pl-12" : "pl-4",
            error ? "border-red-500" : "",
            className
          )}
          placeholder={label}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {/* Floating Label */}
        <span
          ref={labelRef}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none transition-colors duration-300 origin-left"
          style={{ paddingLeft: icon ? '32px' : '0' }}
        >
          {label}
        </span>

        {/* Animated Border */}
        <div 
          ref={borderRef}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-accent-500 to-primary-500"
          style={{ width: '0%' }}
        />
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-2 text-red-400 text-sm animate-slide-up">
          {error}
        </p>
      )}
    </div>
  );
}

export function AnimatedTextArea({ 
  label, 
  error, 
  icon, 
  className, 
  ...props 
}: AnimatedTextAreaProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const label = labelRef.current;
    const border = borderRef.current;

    if (isFocused || hasValue) {
      if (label) {
        gsap.to(label, {
          y: -28,
          scale: 0.85,
          color: '#8b5cf6',
          duration: 0.3,
          ease: "power2.out"
        });
      }
      
      if (border) {
        gsap.to(border, {
          width: '100%',
          duration: 0.4,
          ease: "power2.out"
        });
      }
    } else {
      if (label) {
        gsap.to(label, {
          y: 0,
          scale: 1,
          color: '#9ca3af',
          duration: 0.3,
          ease: "power2.out"
        });
      }
      
      if (border) {
        gsap.to(border, {
          width: '0%',
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  }, [isFocused, hasValue]);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false);
    setHasValue(e.target.value.length > 0);
    props.onBlur?.(e);
  };

  return (
    <div className="relative">
      <div className="relative">
        <textarea
          ref={textareaRef}
          className={cn(
            "w-full bg-white/5 border border-white/20 rounded-2xl py-4 px-4 text-white placeholder-transparent resize-none",
            "focus:outline-none focus:border-accent-500/50 focus:bg-white/10",
            "transition-all duration-300 ease-out",
            error ? "border-red-500" : "",
            className
          )}
          placeholder={label}
          onFocus={handleFocus}
          onBlur={handleBlur}
          rows={4}
          {...props}
        />

        <span
          ref={labelRef}
          className="absolute left-4 top-4 text-gray-400 pointer-events-none transition-colors duration-300 origin-left"
        >
          {label}
        </span>

        <div 
          ref={borderRef}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-accent-500 to-primary-500"
          style={{ width: '0%' }}
        />
      </div>

      {error && (
        <p className="mt-2 text-red-400 text-sm animate-slide-up">
          {error}
        </p>
      )}
    </div>
  );
}
