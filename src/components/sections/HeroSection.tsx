'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import ParticleBackground from '@/components/animations/ParticleBackground';
import TypewriterEffect from '@/components/animations/TypewriterEffect';
import MagneticButton from '@/components/ui/MagneticButton';
import { scrollToElement, prefersReducedMotion } from '@/lib/utils';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return;

    const tl = gsap.timeline({ delay: 0.5 });

    // Animate elements in sequence
    tl.fromTo(titleRef.current, 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(ctaRef.current?.children || [],
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" },
      "-=0.3"
    )
    .fromTo(socialRef.current?.children || [],
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
      "-=0.4"
    );

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToWork = () => {
    scrollToElement('work');
  };

  const scrollToContact = () => {
    scrollToElement('contact');
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950"
    >
      {/* Subtle background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      </div>
      
      {/* Main Content Container with proper spacing */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-20 text-center">
        
        {/* Clean, Modern Name Display */}
        <div className="mb-16">
          <h1 
            ref={titleRef}
            className="text-7xl md:text-8xl lg:text-9xl font-bold mb-8 leading-tight tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: '800' }}
          >
            <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent block mb-4">
              Manoj
            </span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent block text-6xl md:text-7xl lg:text-8xl">
              Sanningammanavar
            </span>
          </h1>
        </div>
        
        {/* Professional Role with clean spacing */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-8">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-white/90 text-xl font-medium">Software Engineer & AI Enthusiast</span>
          </div>
        </div>

        {/* Clean description with better spacing */}
        <div 
          ref={subtitleRef}
          className="mb-24 space-y-8"
        >
          <p className="text-2xl md:text-3xl text-white/70 font-light leading-relaxed max-w-4xl mx-auto">
            I build{' '}
            <TypewriterEffect
              words={[
                "AI-powered applications",
                "intelligent systems", 
                "data-driven solutions",
                "machine learning models"
              ]}
              className="text-blue-400 font-medium"
            />
          </p>

          <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto leading-relaxed">
            Passionate about creating innovative solutions using Python, Machine Learning, and modern web technologies.
          </p>
        </div>

        {/* Clean CTA Section with proper spacing */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-8 justify-center mb-32">
          <button
            onClick={scrollToWork}
            className="px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25"
          >
            View My Work
          </button>
          
          <button
            onClick={scrollToContact}
            className="px-12 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </button>
        </div>

        {/* Clean Social Links */}
        <div 
          ref={socialRef}
          className="flex justify-center gap-8"
        >
          <a
            href="https://github.com/manojsanningammanavar"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110 group"
          >
            <Github className="w-6 h-6 text-white/70 group-hover:text-white transition-colors duration-300" />
            <span className="sr-only">GitHub</span>
          </a>
          
          <a
            href="https://linkedin.com/in/manojsanningammanavar"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-blue-400/30 transition-all duration-300 hover:scale-110 group"
          >
            <Linkedin className="w-6 h-6 text-white/70 group-hover:text-blue-400 transition-colors duration-300" />
            <span className="sr-only">LinkedIn</span>
          </a>
          
          <a
            href="mailto:manojsanningammanavar@gmail.com"
            className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-purple-400/30 transition-all duration-300 hover:scale-110 group"
          >
            <Mail className="w-6 h-6 text-white/70 group-hover:text-purple-400 transition-colors duration-300" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>

      {/* Premium Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <div className="w-6 h-12 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-4 bg-gradient-to-b from-electric-blue to-electric-pink rounded-full animate-pulse" />
          </div>
          <span className="text-white/50 text-xs font-medium tracking-wider uppercase">Scroll</span>
        </div>
      </div>

      {/* Ambient light effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-electric-pink/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
    </section>
  );
}
