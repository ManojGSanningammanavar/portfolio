'use client';

import { useState, useRef } from 'react';
import { ExternalLink, Github, Play } from 'lucide-react';
import { useTiltEffect } from '@/hooks/useMouseInteraction';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  className?: string;
  onClick?: () => void;
}

export default function ProjectCard({
  title,
  description,
  category,
  image,
  technologies,
  liveUrl,
  githubUrl,
  videoUrl,
  className,
  onClick
}: ProjectCardProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useTiltEffect(10);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoUrl && videoRef.current) {
      setIsVideoPlaying(true);
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      setIsVideoPlaying(false);
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden",
        "hover:bg-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer",
        "transform-gpu will-change-transform",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* Image/Video Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* Static Image */}
        <Image
          src={image}
          alt={title}
          fill
          className={cn(
            "object-cover transition-all duration-700",
            isVideoPlaying ? "opacity-0 scale-110" : "opacity-100 scale-100 group-hover:scale-110",
            imageLoaded ? "blur-0" : "blur-sm"
          )}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Video Overlay */}
        {videoUrl && (
          <video
            ref={videoRef}
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
              isVideoPlaying ? "opacity-100" : "opacity-0"
            )}
            muted
            loop
            playsInline
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}

        {/* Play Icon Overlay */}
        {videoUrl && !isVideoPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-accent-500/80 backdrop-blur-sm text-white text-sm font-medium rounded-full">
            {category}
          </span>
        </div>

        {/* Links Overlay */}
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4 text-white" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4 text-white" />
            </a>
          )}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.slice(0, 4).map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-white/10 text-white text-xs rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="px-2 py-1 bg-white/10 text-gray-300 text-xs rounded-md">
              +{technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-accent-500/50 transition-colors duration-500 pointer-events-none" />
      
      {/* Shine Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </div>
    </div>
  );
}
