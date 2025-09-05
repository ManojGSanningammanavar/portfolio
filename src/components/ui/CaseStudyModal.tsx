'use client';

import { useEffect, useRef } from 'react';
import { X, ExternalLink, Github, Calendar, User, Target, Lightbulb, Cog, Trophy } from 'lucide-react';
import { gsap } from 'gsap';
import Image from 'next/image';
import { cn, prefersReducedMotion } from '@/lib/utils';

interface CaseStudyData {
  title: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  duration: string;
  role: string;
  images: string[];
  liveUrl?: string;
  githubUrl?: string;
}

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: CaseStudyData | null;
}

export default function CaseStudyModal({ isOpen, onClose, data }: CaseStudyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    if (isOpen && modalRef.current && contentRef.current && overlayRef.current) {
      // Animate in
      gsap.set(modalRef.current, { display: 'flex' });
      gsap.set(contentRef.current, { scale: 0.8, opacity: 0 });
      gsap.set(overlayRef.current, { opacity: 0 });

      const tl = gsap.timeline();
      tl.to(overlayRef.current, { opacity: 1, duration: 0.3 })
        .to(contentRef.current, { 
          scale: 1, 
          opacity: 1, 
          duration: 0.5, 
          ease: "back.out(1.7)" 
        }, "-=0.2");

      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else if (!isOpen && modalRef.current && contentRef.current && overlayRef.current) {
      // Animate out
      const tl = gsap.timeline();
      tl.to(contentRef.current, { 
        scale: 0.8, 
        opacity: 0, 
        duration: 0.3, 
        ease: "power2.in" 
      })
        .to(overlayRef.current, { opacity: 0, duration: 0.2 })
        .set(modalRef.current, { display: 'none' });

      // Restore body scroll
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!data) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ display: 'none' }}
    >
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleOverlayClick}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative w-full max-w-6xl max-h-[90vh] bg-slate-900/95 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10"
      >
        {/* Header */}
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur-md border-b border-white/10 p-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">{data.title}</h2>
              <p className="text-accent-400 font-medium">{data.category}</p>
            </div>
            <div className="flex items-center gap-4">
              {/* Links */}
              {data.liveUrl && (
                <a
                  href={data.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
                >
                  <ExternalLink className="w-5 h-5 text-white" />
                </a>
              )}
              {data.githubUrl && (
                <a
                  href={data.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
                >
                  <Github className="w-5 h-5 text-white" />
                </a>
              )}
              
              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)] custom-scrollbar">
          <div className="p-6 space-y-8">
            {/* Project Overview */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-500/20 rounded-lg">
                  <Calendar className="w-5 h-5 text-accent-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Duration</p>
                  <p className="text-white font-medium">{data.duration}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-500/20 rounded-lg">
                  <User className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Role</p>
                  <p className="text-white font-medium">{data.role}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Trophy className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Status</p>
                  <p className="text-white font-medium">Completed</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-300 text-lg leading-relaxed">{data.description}</p>
            </div>

            {/* Images Gallery */}
            {data.images.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Project Showcase</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {data.images.map((image, index) => (
                    <div key={index} className="relative aspect-[16/10] rounded-xl overflow-hidden">
                      <Image
                        src={image}
                        alt={`${data.title} screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Details */}
            <div className="grid md:grid-cols-3 gap-8">
              {/* Challenge */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500/20 rounded-lg">
                    <Target className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">The Challenge</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{data.challenge}</p>
              </div>

              {/* Solution */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-500/20 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">The Solution</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{data.solution}</p>
              </div>

              {/* Outcome */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <Trophy className="w-5 h-5 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">The Outcome</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{data.outcome}</p>
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Cog className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Technologies Used</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {data.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white/10 text-white rounded-full text-sm font-medium border border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
