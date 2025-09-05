import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Sophisticated color palette inspired by top portfolios
        primary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          400: "#0ea5e9",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          900: "#0c4a6e",
        },
        accent: {
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
        neutral: {
          800: "#1f2937",
          900: "#111827",
          950: "#0f0f0f",
        },
        electric: {
          blue: "#00d4ff",
          purple: "#7c3aed",
          pink: "#ec4899",
        },
        glass: {
          light: "rgba(255, 255, 255, 0.05)",
          medium: "rgba(255, 255, 255, 0.1)",
          dark: "rgba(0, 0, 0, 0.2)",
        }
      },
      animation: {
        // Premium entrance animations
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'slide-up': 'slideUp 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'slide-right': 'slideRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        
        // Floating and ambient animations
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out infinite 2s',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        
        // Interactive animations
        'magnetic': 'magnetic 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'paper-plane': 'paperPlane 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'typewriter': 'typewriter 3s steps(30) forwards',
        
        // Background animations
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'particle-float': 'particleFloat 12s linear infinite',
        'skill-fill': 'skillFill 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        
        // Text animations
        'text-shimmer': 'textShimmer 2.5s ease-in-out infinite',
        'text-reveal': 'textReveal 1s cubic-bezier(0.77, 0, 0.175, 1) forwards',
      },
      keyframes: {
        // Enhanced entrance animations
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(60px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-60px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8) rotate(-5deg)' },
          '50%': { opacity: '0.5', transform: 'scale(1.05) rotate(2deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        
        // Advanced floating animations
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px) rotate(0deg)' },
          '25%': { transform: 'translateY(-8px) translateX(2px) rotate(1deg)' },
          '50%': { transform: 'translateY(-15px) translateX(0px) rotate(0deg)' },
          '75%': { transform: 'translateY(-8px) translateX(-2px) rotate(-1deg)' },
        },
        
        // Premium glow effects
        pulseGlow: {
          '0%': { 
            boxShadow: '0 0 20px rgba(124, 58, 237, 0.4), 0 0 40px rgba(124, 58, 237, 0.2)',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(124, 58, 237, 0.8), 0 0 80px rgba(124, 58, 237, 0.4)',
            transform: 'scale(1.02)'
          },
          '100%': { 
            boxShadow: '0 0 20px rgba(124, 58, 237, 0.4), 0 0 40px rgba(124, 58, 237, 0.2)',
            transform: 'scale(1)'
          },
        },
        
        // Sophisticated rotation
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        
        // Interactive feedback
        magnetic: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '50%': { transform: 'scale(1.08) rotate(2deg)' },
          '100%': { transform: 'scale(1.05) rotate(0deg)' },
        },
        
        // Enhanced paper plane
        paperPlane: {
          '0%': { transform: 'translateX(0) translateY(0) rotate(0deg) scale(1)' },
          '30%': { transform: 'translateX(30px) translateY(-10px) rotate(8deg) scale(1.1)' },
          '100%': { transform: 'translateX(120px) translateY(-30px) rotate(15deg) scale(0.8)', opacity: '0' },
        },
        
        // Sophisticated typewriter
        typewriter: {
          '0%': { width: '0', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { width: '100%', opacity: '1' },
        },
        
        // Dynamic gradient background
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        
        // Enhanced particle movement
        particleFloat: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg) scale(1)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translateY(-100px) translateX(50px) rotate(180deg) scale(1.2)', opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-200px) translateX(100px) rotate(360deg) scale(0.8)', opacity: '0' },
        },
        
        // Premium skill animation
        skillFill: {
          '0%': { width: '0%', backgroundColor: 'rgba(124, 58, 237, 0.3)' },
          '50%': { backgroundColor: 'rgba(124, 58, 237, 0.7)' },
          '100%': { width: 'var(--skill-width)', backgroundColor: 'rgba(124, 58, 237, 1)' },
        },
        
        // Text effects
        textShimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        
        textReveal: {
          '0%': { 
            clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)',
            transform: 'translateY(20px)',
          },
          '100%': { 
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            transform: 'translateY(0)',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      cursor: {
        'fancy': 'url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iNiIgZmlsbD0iIzhiNWNmNiIgZmlsbC1vcGFjaXR5PSIwLjgiLz4KPC9zdmc+) 16 16, auto',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [],
};
export default config;
