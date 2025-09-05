'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useMouseInteraction } from '@/hooks/useMouseInteraction';
import { prefersReducedMotion } from '@/lib/utils';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'click'>('default');
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMouseInteraction();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    // Update cursor position
    gsap.to(cursor, {
      x: mousePosition.x,
      y: mousePosition.y,
      duration: 0,
    });

    gsap.to(follower, {
      x: mousePosition.x,
      y: mousePosition.y,
      duration: 0.15,
      ease: "power2.out"
    });
  }, [mousePosition]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    // Cursor size and style based on type
    switch (cursorType) {
      case 'hover':
        gsap.to(cursor, {
          scale: 0.5,
          duration: 0.3,
          ease: "power2.out"
        });
        gsap.to(follower, {
          scale: 2,
          duration: 0.3,
          ease: "power2.out"
        });
        break;
      case 'click':
        gsap.to(cursor, {
          scale: 0.3,
          duration: 0.1,
          ease: "power2.out"
        });
        gsap.to(follower, {
          scale: 0.8,
          duration: 0.1,
          ease: "power2.out"
        });
        break;
      default:
        gsap.to(cursor, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
        gsap.to(follower, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
    }
  }, [cursorType]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    // Show cursor when mouse moves
    const handleMouseMove = () => {
      if (!isVisible) setIsVisible(true);
    };

    // Hide cursor when mouse leaves window
    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Handle hover states
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && typeof target.matches === 'function' && target.matches('button, a, [role="button"], .cursor-hover')) {
        setCursorType('hover');
      }
    };

    const handleMouseLeaveElement = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && typeof target.matches === 'function' && target.matches('button, a, [role="button"], .cursor-hover')) {
        setCursorType('default');
      }
    };

    // Handle click states
    const handleMouseDown = () => setCursorType('click');
    const handleMouseUp = () => setCursorType('default');

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeaveElement, true);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeaveElement, true);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isVisible]);

  if (prefersReducedMotion() || typeof window === 'undefined') {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference">
      {/* Main Cursor */}
      <div
        ref={cursorRef}
        className={`absolute w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          transform: 'translate(-50%, -50%)',
          willChange: 'transform'
        }}
      />

      {/* Follower */}
      <div
        ref={followerRef}
        className={`absolute w-8 h-8 border border-white/50 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          transform: 'translate(-50%, -50%)',
          willChange: 'transform'
        }}
      />
    </div>
  );
}
