import HeroSection from '@/components/sections/HeroSection';
import WorkSection from '@/components/sections/WorkSection';
import AboutSection from '@/components/sections/AboutSection';
import ContactSection from '@/components/sections/ContactSection';
import CustomCursor from '@/components/animations/CustomCursor';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Page Sections */}
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-300 text-sm">
                © {new Date().getFullYear()} Manoj Sanningammanavar. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Built with Next.js, TypeScript, GSAP, and Three.js
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <a
                href="mailto:manojsanningammanavar@gmail.com"
                className="text-gray-400 hover:text-accent-400 transition-colors duration-200 text-sm"
              >
                manojsanningammanavar@gmail.com
              </a>
              <a
                href="tel:+916361265805"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
              >
                +91 636 1265 805
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-gray-400 text-xs">
              🚀 This portfolio showcases modern web development with advanced animations and interactions
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
