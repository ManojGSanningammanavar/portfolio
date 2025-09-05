'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Calendar, MapPin, Building } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  location: string;
  description: string;
  achievements: string[];
}

// Manoj's actual career journey
const timelineData: TimelineItem[] = [
  {
    year: "2025",
    title: "AI & Cloud Intern",
    company: "Edureka Foundation - IBM SkillsBuild",
    location: "Remote",
    description: "Ongoing internship in AI, ML, and Cloud Computing with focus on practical applications.",
    achievements: [
      "Completed AICTE internship in AI, ML, Cloud Computing",
      "Built projects using IBM Watson, IBM Granite, RAG, and NLP",
      "Gained hands-on experience in cloud-based AI solutions"
    ]
  },
  {
    year: "2025",
    title: "Python Programming Intern",
    company: "Vault of Codes",
    location: "Remote",
    description: "Focused on solving real-world problems using Python and technical skill development.",
    achievements: [
      "Solved real-world problems using Python",
      "Praised for technical soundness and result-driven work",
      "Enhanced programming skills and problem-solving abilities"
    ]
  },
  {
    year: "2024",
    title: "AI Intern",
    company: "Edureka - Wipro Collaboration",
    location: "Remote",
    description: "Built ML models and designed preprocessing pipelines for deep learning applications.",
    achievements: [
      "Built ML models with Python, TensorFlow, PyTorch",
      "Designed preprocessing pipelines for training deep learning models",
      "Gained practical experience in AI model development"
    ]
  },
  {
    year: "2023",
    title: "Computer Science Student",
    company: "Dayananda Sagar University",
    location: "Bengaluru, India",
    description: "Started BTech in Computer Science & Engineering with focus on AI and software development.",
    achievements: [
      "Maintaining excellent GPA of 9.11",
      "Strong foundation in object-oriented programming and data structures",
      "Active participation in coding and technical activities"
    ]
  }
];

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !timelineRef.current || !lineRef.current) return;

    const items = timelineRef.current.querySelectorAll('.timeline-item');
    const line = lineRef.current;

    // Set initial states
    gsap.set(line, { scaleY: 0, transformOrigin: 'top' });
    gsap.set(items, { opacity: 0, x: -50 });

    // Animate timeline line
    gsap.to(line, {
      scaleY: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 60%",
        end: "bottom 40%",
        scrub: true
      }
    });

    // Animate timeline items
    items.forEach((item, index) => {
      gsap.to(item, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={timelineRef} className="relative max-w-4xl mx-auto">
      {/* Timeline Line */}
      <div
        ref={lineRef}
        className="absolute left-8 top-0 w-0.5 h-full bg-gradient-to-b from-accent-500 via-primary-500 to-accent-500"
      />

      {/* Timeline Items */}
      <div className="space-y-12">
        {timelineData.map((item, index) => (
          <div
            key={index}
            className="timeline-item relative pl-20"
          >
            {/* Year Dot */}
            <div className="absolute left-6 top-0 w-5 h-5 bg-accent-500 rounded-full border-4 border-slate-900 z-10">
              <div className="absolute inset-1 bg-accent-400 rounded-full animate-pulse" />
            </div>

            {/* Year Label */}
            <div className="absolute left-0 top-8 text-accent-400 font-bold text-sm transform -rotate-90 origin-left">
              {item.year}
            </div>

            {/* Content Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group">
              {/* Header */}
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <div className="flex items-center gap-4 text-gray-300 text-sm mb-2">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4" />
                    <span>{item.company}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-4 leading-relaxed">
                {item.description}
              </p>

              {/* Achievements */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-accent-400 mb-2">Key Achievements:</h4>
                <ul className="space-y-1">
                  {item.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="text-gray-300 text-sm flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-2 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
