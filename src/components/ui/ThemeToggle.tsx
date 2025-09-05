'use client';

import { useEffect, useRef, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { gsap } from 'gsap';
import { useMagneticEffect } from '@/hooks/useMouseInteraction';
import { prefersReducedMotion } from '@/lib/utils';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true); // Portfolio defaults to dark theme
  const toggleRef = useMagneticEffect(0.2);
  const iconRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Apply theme to document
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('--background', '#0a0a0a');
      document.documentElement.style.setProperty('--foreground', '#ffffff');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('--background', '#ffffff');
      document.documentElement.style.setProperty('--foreground', '#0a0a0a');
    }
  }, [isDark]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const icon = iconRef.current;
    const bg = bgRef.current;

    if (!icon || !bg) return;

    if (isDark) {
      // Animate to dark mode
      gsap.to(icon, {
        rotation: 180,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)"
      });
      gsap.to(bg, {
        backgroundColor: "#1e293b",
        duration: 0.5,
        ease: "power2.out"
      });
    } else {
      // Animate to light mode
      gsap.to(icon, {
        rotation: 0,
        scale: 1.1,
        duration: 0.5,
        ease: "back.out(1.7)"
      });
      gsap.to(bg, {
        backgroundColor: "#f1f5f9",
        duration: 0.5,
        ease: "power2.out"
      });
    }
  }, [isDark]);

  const handleToggle = () => {
    if (!prefersReducedMotion()) {
      // Add a fun bounce animation on toggle
      const icon = iconRef.current;
      if (icon) {
        gsap.to(icon, {
          scale: 0.8,
          duration: 0.1,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
        });
      }
    }

    setIsDark(!isDark);
  };

  return (
    <button
      ref={toggleRef}
      onClick={handleToggle}
      className="fixed top-6 right-6 z-50 p-3 rounded-full border border-white/20 backdrop-blur-sm 
                 hover:border-white/40 transition-all duration-300 group"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 rounded-full opacity-20"
        style={{ backgroundColor: isDark ? '#1e293b' : '#f1f5f9' }}
      />

      {/* Icon Container */}
      <div
        ref={iconRef}
        className="relative z-10 w-6 h-6 flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors duration-200" />
        ) : (
          <Sun className="w-5 h-5 text-amber-600 group-hover:text-amber-500 transition-colors duration-200" />
        )}
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className={`absolute inset-0 rounded-full blur-md ${
            isDark ? 'bg-slate-400/20' : 'bg-amber-400/20'
          }`}
        />
      </div>
    </button>
  );
}
