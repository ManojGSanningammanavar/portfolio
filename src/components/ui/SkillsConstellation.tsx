'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Skill {
  name: string;
  level: number; // 1-100
  category: 'frontend' | 'backend' | 'design' | 'tools';
  color: string;
}

// Manoj's actual skills based on resume
const skills: Skill[] = [
  // Programming Languages
  { name: 'Python', level: 90, category: 'backend', color: '#3776AB' },
  { name: 'JavaScript', level: 75, category: 'frontend', color: '#F7DF1E' },
  { name: 'C++', level: 80, category: 'backend', color: '#00599C' },
  { name: 'Java', level: 75, category: 'backend', color: '#ED8B00' },
  
  // Web Technologies
  { name: 'HTML', level: 85, category: 'frontend', color: '#E34F26' },
  { name: 'CSS', level: 80, category: 'frontend', color: '#1572B6' },
  { name: 'Node.js', level: 70, category: 'frontend', color: '#68A063' },
  { name: 'React', level: 75, category: 'frontend', color: '#61DAFB' },
  { name: 'Next.js', level: 70, category: 'frontend', color: '#000000' },
  
  // AI/ML & Data
  { name: 'TensorFlow', level: 85, category: 'design', color: '#FF6F00' },
  { name: 'PyTorch', level: 80, category: 'design', color: '#EE4C2C' },
  { name: 'NLP', level: 85, category: 'design', color: '#8B5CF6' },
  { name: 'Flask', level: 75, category: 'backend', color: '#000000' },
  
  // Databases & Tools
  { name: 'MongoDB', level: 75, category: 'tools', color: '#47A248' },
  { name: 'MySQL', level: 80, category: 'tools', color: '#4479A1' },
  { name: 'LaTeX', level: 70, category: 'tools', color: '#008080' },
  { name: 'DSA', level: 85, category: 'tools', color: '#FF5722' }
];

const categoryColors = {
  frontend: '#3B82F6',
  backend: '#10B981',
  design: '#8B5CF6', // AI/ML category
  tools: '#F59E0B'
};

export default function SkillsConstellation() {
  const constellationRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !constellationRef.current) return;

    const skillNodes = constellationRef.current.querySelectorAll('.skill-node');

    // Animate skill nodes on scroll
    skillNodes.forEach((node, index) => {
      gsap.fromTo(node,
        {
          scale: 0,
          opacity: 0,
          rotation: -180
        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: constellationRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Generate constellation positions
  const getSkillPosition = (index: number, total: number) => {
    const centerX = 50;
    const centerY = 50;
    const baseRadius = 30;
    const skill = skills[index];
    
    // Group skills by category in different orbits
    const categoryIndex = Object.keys(categoryColors).indexOf(skill.category);
    const skillsInCategory = skills.filter(s => s.category === skill.category);
    const indexInCategory = skillsInCategory.indexOf(skill);
    
    const radius = baseRadius + (categoryIndex * 8);
    const angle = (indexInCategory / skillsInCategory.length) * 2 * Math.PI + (categoryIndex * Math.PI / 4);
    
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    
    return { x: `${x}%`, y: `${y}%` };
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-square">
      {/* Constellation Container */}
      <div
        ref={constellationRef}
        className="relative w-full h-full"
      >
        {/* Connection Lines Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          width="800"
          height="800"
        />

        {/* Center Hub */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full flex items-center justify-center shadow-lg">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-slate-900 font-bold text-sm">YOU</span>
            </div>
          </div>
        </div>

        {/* Skill Nodes */}
        {skills.map((skill, index) => {
          const position = getSkillPosition(index, skills.length);
          const size = Math.max(60, skill.level * 0.8);
          
          return (
            <div
              key={skill.name}
              className="skill-node absolute group cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: position.x,
                top: position.y,
                width: `${size}px`,
                height: `${size}px`
              }}
            >
              {/* Skill Circle */}
              <div
                className="w-full h-full rounded-full border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                style={{
                  backgroundColor: `${categoryColors[skill.category]}20`,
                  borderColor: categoryColors[skill.category],
                  boxShadow: `0 0 20px ${categoryColors[skill.category]}40`
                }}
              >
                <span className="text-white font-semibold text-xs text-center px-1">
                  {skill.name}
                </span>
              </div>

              {/* Skill Level Ring */}
              <div className="absolute inset-0 rounded-full">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="opacity-30"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={categoryColors[skill.category]}
                    strokeWidth="2"
                  />
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={categoryColors[skill.category]}
                    strokeWidth="3"
                    strokeDasharray={`${skill.level}, 100`}
                    className="transition-all duration-1000 ease-out"
                    style={{
                      filter: `drop-shadow(0 0 5px ${categoryColors[skill.category]})`
                    }}
                  />
                </svg>
              </div>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="bg-slate-900/95 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap border border-white/20">
                  <div className="font-semibold">{skill.name}</div>
                  <div className="text-xs text-gray-300">{skill.level}% proficiency</div>
                  <div className="text-xs text-accent-400 capitalize">{skill.category}</div>
                </div>
              </div>

              {/* Pulsing Effect */}
              <div 
                className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ backgroundColor: categoryColors[skill.category] }}
              />
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-4 border border-white/20">
        <h4 className="text-white font-semibold mb-3 text-sm">Categories</h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(categoryColors).map(([category, color]) => (
            <div key={category} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-gray-300 text-xs capitalize">{category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent-400/30 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
