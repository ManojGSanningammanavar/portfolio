'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Play, Pause, Download, Award, Users, Coffee, Calendar } from 'lucide-react';
import Image from 'next/image';
import Timeline from '@/components/ui/Timeline';
import SkillsConstellation from '@/components/ui/SkillsConstellation';
import MagneticButton from '@/components/ui/MagneticButton';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { prefersReducedMotion } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Manoj's actual achievements
const stats = [
  { icon: Calendar, label: 'Years of Study', value: '3+' },
  { icon: Users, label: 'Internships', value: '3' },
  { icon: Coffee, label: 'Projects Completed', value: '10+' },
  { icon: Award, label: 'GPA', value: '9.11' },
];

export default function AboutSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const sectionRef = useScrollAnimation();
  const titleRef = useStaggerAnimation(0.1);
  const statsRef = useStaggerAnimation(0.15);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoToggle = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Passionate developer crafting digital experiences that make a difference
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-blue-600">Manoj</span>
            </h3>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              I'm an aspiring software engineer and AI enthusiast with hands-on experience in building 
              intelligent and data-driven applications using Python, NLP, and web technologies. 
              Currently pursuing BTech in Computer Science & Engineering at Dayananda Sagar University, 
              Bengaluru with a strong GPA of 9.11.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              My passion lies in solving real-world problems using specific AI and automation techniques. 
              I have experience with machine learning models, web development, and cloud computing through 
              various internships and projects. I'm always eager to learn new technologies and contribute 
              to innovative solutions that make a difference.
            </p>

            {/* Personal Interests */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['🤖 AI & ML', '🐍 Python', '☁️ Cloud Computing', '📊 Data Science', '🏸 Badminton', '🎵 Music'].map((interest, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium hover:border-gray-300 hover:shadow-sm transition-all duration-200"
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* Download Resume Button */}
            <div className="pt-8">
              <button className="inline-flex items-center px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors duration-200">
                <Download className="w-4 h-4 mr-2" />
                Download Resume
              </button>
            </div>
          </div>

          {/* Image Container */}
          <div className="relative">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 border border-gray-200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-8xl text-gray-300">👨‍💻</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="mb-4 flex justify-center">
                <div className="p-3 bg-blue-50 rounded-2xl group-hover:bg-blue-100 transition-colors duration-300">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Skills & Technologies */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Skills & Technologies
            </h3>
            <p className="text-gray-600 text-lg">
              Tools and technologies I work with
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Programming Languages */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {['Python', 'JavaScript', 'C++', 'Java', 'HTML', 'CSS'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Frameworks & Libraries */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Frameworks</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Flask', 'TensorFlow', 'Node.js', 'Express', 'FastAPI'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Platforms */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Tools & Platforms</h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'IBM Watson'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Career Journey */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              My Journey
            </h3>
            <p className="text-gray-600 text-lg">
              Key milestones in my academic and professional development
            </p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-2xl p-8">
            <div className="space-y-8">
              {/* Education */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">BTech in Computer Science & Engineering</h4>
                  <p className="text-blue-600 font-medium">Dayananda Sagar University, Bengaluru</p>
                  <p className="text-gray-600">2021 - Present • GPA: 9.11/10</p>
                </div>
              </div>

              {/* AI Internship */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">AI/ML Development Internships</h4>
                  <p className="text-green-600 font-medium">Multiple Organizations</p>
                  <p className="text-gray-600">Focus on Python, NLP, and cloud computing technologies</p>
                </div>
              </div>

              {/* Projects */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">10+ Technical Projects</h4>
                  <p className="text-purple-600 font-medium">AI, Web Development, and Data Science</p>
                  <p className="text-gray-600">Including AI agents, web applications, and ML models</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certificates Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Certifications & Achievements
          </h3>
          <p className="text-gray-600 text-lg mb-12">
            Professional achievements and continuous learning
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[1, 2, 3].map((cert, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg mb-4 flex items-center justify-center">
                  <Award className="w-12 h-12 text-blue-600" />
                </div>
                <h4 className="text-gray-900 font-semibold mb-2">Certificate Name</h4>
                <p className="text-gray-600 text-sm">Issuing Organization</p>
                <p className="text-gray-500 text-xs mt-1">Year Obtained</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-blue-700 text-sm">
              📁 Add your actual certificates to{' '}
              <code className="bg-blue-100 px-2 py-1 rounded text-xs">/public/assets/certificates/</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
