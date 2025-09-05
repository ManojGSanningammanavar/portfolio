'use client';

import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import ProjectCard from '@/components/ui/ProjectCard';
import CaseStudyModal, { CaseStudyData } from '@/components/ui/CaseStudyModal';
import { useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { prefersReducedMotion } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Manoj's actual projects based on resume
const projects = [
  {
    id: 1,
    title: "AI Grant & Funding Finder Agent",
    description: "An Agentic AI solution using IBM Watson, IBM Granite, RAG, and NLP to discover tailored grant opportunities for startups with automated research and instant proposal drafts.",
    category: "AI & Machine Learning",
    image: "/assets/projects/project-1/hero-image.svg",
    videoUrl: "/assets/projects/project-1/preview.mp4",
    technologies: ["IBM Watson", "IBM Granite", "RAG", "NLP", "Python"],
    liveUrl: "https://github.com/manojsanningammanavar/ai-grant-finder",
    githubUrl: "https://github.com/manojsanningammanavar/ai-grant-finder",
    caseStudy: {
      title: "AI Grant & Funding Finder Agent",
      category: "AI & Machine Learning",
      description: "An intelligent system that leverages foundation models to help startups discover relevant grant opportunities and generate automated proposal drafts for personalized funding research.",
      challenge: "Startups struggle to find relevant grant opportunities due to information scattered across multiple sources. The process is time-consuming and often requires extensive manual research to identify suitable funding options.",
      solution: "Developed an Agentic AI solution using IBM Watson and IBM Granite with RAG (Retrieval-Augmented Generation) to automatically research and categorize grant opportunities. Integrated NLP for trend insights and automated proposal generation.",
      outcome: "Created a comprehensive system that significantly reduces research time by generating instant proposal drafts and providing actionable trend insights for targeted funding opportunities.",
      technologies: ["IBM Watson", "IBM Granite", "RAG", "NLP", "Python", "AI Agents"],
      duration: "2 months",
      role: "AI Developer",
      images: [
        "/assets/projects/project-1/mockup-desktop.jpg",
        "/assets/projects/project-1/mockup-mobile.jpg"
      ]
    }
  },
  {
    id: 2,
    title: "Student Performance Tracker (Web App)",
    description: "A comprehensive web application using Python and Flask with OOP-based design to manage student grades efficiently. Features secure data storage and performance analytics.",
    category: "Web Development",
    image: "/assets/projects/project-2/hero-image.svg",
    videoUrl: "/assets/projects/project-2/preview.mp4",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://github.com/manojsanningammanavar/student-performance-tracker",
    githubUrl: "https://github.com/manojsanningammanavar/student-performance-tracker",
    caseStudy: {
      title: "Student Performance Tracker",
      category: "Web Development",
      description: "A web-based student management system built with Python Flask, featuring secure data storage, grade tracking, and performance analytics with intuitive user interface.",
      challenge: "Educational institutions needed an efficient way to track student performance, manage grades, and generate insights. Existing solutions were often complex or lacked proper data visualization.",
      solution: "Built a web application using Python Flask with object-oriented design principles. Integrated SQLite for data storage, deployed on Heroku, and implemented features for efficient grade management and performance tracking.",
      outcome: "Created an intuitive system that streamlines grade management with secure data handling, comprehensive performance analytics, and user-friendly interface for educators.",
      technologies: ["Python", "Flask", "SQLite", "HTML/CSS", "JavaScript", "Heroku"],
      duration: "1 month",
      role: "Full Stack Developer",
      images: [
        "/assets/projects/project-2/mockup-desktop.jpg",
        "/assets/projects/project-2/mockup-mobile.jpg"
      ]
    }
  },
  {
    id: 3,
    title: "Personal Expense Tracker",
    description: "A CLI-based expense tracking application built with Python, providing detailed expense logging, CSV data export, and comprehensive budget analysis capabilities.",
    category: "Python Development",
    image: "/assets/projects/project-3/hero-image.svg",
    videoUrl: "/assets/projects/project-3/preview.mp4",
    technologies: ["Python", "CSV", "Data Analysis", "CLI"],
    liveUrl: "https://github.com/manojsanningammanavar/expense-tracker",
    githubUrl: "https://github.com/manojsanningammanavar/expense-tracker",
    caseStudy: {
      title: "Personal Expense Tracker",
      category: "Python Development",
      description: "A command-line based personal finance management tool that helps users track expenses, categorize spending, and analyze financial patterns with data export capabilities.",
      challenge: "Many people struggle to keep track of their expenses and analyze spending patterns. Existing apps often require internet connectivity or have complex interfaces that discourage regular use.",
      solution: "Created a CLI-based expense tracker using Python that works offline. Implemented expense categorization, CSV data export for analysis, and budget tracking features with a simple, intuitive command-line interface.",
      outcome: "Developed a lightweight, efficient tool that makes expense tracking accessible without requiring internet connectivity. Features comprehensive data analysis and easy-to-use CSV export functionality.",
      technologies: ["Python", "CSV Processing", "Data Analysis", "Command Line Interface"],
      duration: "2 weeks",
      role: "Python Developer",
      images: [
        "/assets/projects/project-3/mockup-desktop.jpg",
        "/assets/projects/project-3/mockup-mobile.jpg"
      ]
    }
  },
  {
    id: 4,
    title: "Handwritten Digit Recognition (MNIST)",
    description: "Deep learning project using LeNet-5 model and TensorFlow to classify MNIST digits with 98% accuracy. Features advanced preprocessing techniques and model optimization.",
    category: "Machine Learning",
    image: "/assets/projects/project-4/hero-image.svg",
    videoUrl: "/assets/projects/project-4/preview.mp4",
    technologies: ["Python", "TensorFlow", "LeNet-5", "CNN", "MNIST"],
    liveUrl: "https://github.com/manojsanningammanavar/mnist-digit-recognition",
    githubUrl: "https://github.com/manojsanningammanavar/mnist-digit-recognition",
    caseStudy: {
      title: "Handwritten Digit Recognition",
      category: "Machine Learning",
      description: "A deep learning project implementing LeNet-5 architecture to classify handwritten digits from the MNIST dataset with high accuracy and robust feature extraction.",
      challenge: "Developing an accurate handwritten digit recognition system that can handle variations in handwriting styles, image quality, and noise while maintaining high performance.",
      solution: "Implemented LeNet-5 convolutional neural network using TensorFlow with advanced preprocessing techniques including normalization, reshaping, and optimized CNN layers for robust feature extraction.",
      outcome: "Achieved 98% accuracy on MNIST dataset with practical OCR applications. Applied preprocessing techniques, showcased continuous matrices, and demonstrated model performance using confusion matrices.",
      technologies: ["Python", "TensorFlow", "LeNet-5", "CNN", "Image Processing"],
      duration: "3 weeks",
      role: "ML Engineer",
      images: [
        "/assets/projects/project-4/mockup-desktop.jpg",
        "/assets/projects/project-4/mockup-mobile.jpg"
      ]
    }
  }
];

export default function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<CaseStudyData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useStaggerAnimation(0.1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const scrollWidth = container.scrollWidth - container.clientWidth;

    // Horizontal scroll animation
    gsap.to(container, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        end: `+=${scrollWidth + window.innerWidth}`,
        invalidateOnRefresh: true
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const openCaseStudy = (project: typeof projects[0]) => {
    setSelectedProject(project.caseStudy);
    setIsModalOpen(true);
  };

  const closeCaseStudy = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <>
      <section 
        id="work"
        ref={sectionRef} 
        className="relative py-24 bg-white"
      >
        {/* Clean Section Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={titleRef} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured Work
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A showcase of projects that demonstrate my technical expertise and problem-solving abilities
            </p>
          </div>

          {/* Clean Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div 
                key={project.id}
                className="group bg-white rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-t-2xl bg-gray-100 aspect-video">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                    <div className="text-6xl text-gray-300">📱</div>
                  </div>
                  {/* Project Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-sm font-medium text-gray-700 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-sm text-gray-700 rounded-lg font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <button
                      onClick={() => openCaseStudy(project)}
                      className="flex-1 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors duration-200"
                    >
                      View Case Study
                    </button>
                    
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-20">
            <p className="text-gray-600 mb-6">Interested in seeing more of my work?</p>
            <a
              href="https://github.com/manojsanningammanavar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors duration-200"
            >
              View All Projects on GitHub
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <CaseStudyModal
        isOpen={isModalOpen}
        onClose={closeCaseStudy}
        data={selectedProject}
      />
    </>
  );
}
