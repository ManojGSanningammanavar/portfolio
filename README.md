# 🚀 World-Class Developer Portfolio

A stunning, modern portfolio built with cutting-edge technologies featuring immersive animations, interactive 3D elements, and world-class design.

## ✨ Features

- **🎨 Interactive WebGL Particle Background** - Stunning Three.js particle system that responds to mouse movement
- **🖱️ Custom Animated Cursor** - Magnetic hover effects and smooth cursor interactions
- **📱 Horizontal Scrolling Projects** - Cinematic project showcase with case study overlays
- **⏳ Animated Career Timeline** - Interactive timeline with scroll-triggered animations
- **🌟 Skills Constellation** - Unique skill visualization in a constellation format
- **💌 Animated Contact Form** - Paper airplane submit animation and floating input labels
- **🌙 Smooth Theme Toggle** - Dark/light mode with seamless transitions
- **📱 Fully Responsive** - Optimized for all devices and screen sizes
- **♿ Accessibility First** - WCAG compliant with keyboard navigation and screen reader support
- **⚡ Performance Optimized** - Image optimization, lazy loading, and code splitting

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, TypeScript, React
- **Styling:** Tailwind CSS, Custom CSS
- **Animations:** GSAP, Three.js, Framer Motion
- **Icons:** Lucide React
- **Performance:** Next.js Image Optimization, Code Splitting

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Where to Add Your Content

### 📸 **STEP 1: Add Your Photos**
```
public/assets/images/
├── profile-photo.jpg        # Your professional headshot (800x800px)
├── hero-avatar.jpg         # Optional: Hero section avatar (400x400px)
└── working-video-thumbnail.jpg  # Thumbnail for intro video
```

### 🎬 **STEP 2: Add Your Videos**
```
public/assets/videos/
├── intro-working.mp4       # Short video of you working (5-10 seconds)
└── intro-working.jpg       # Video thumbnail
```

### 🏆 **STEP 3: Add Your Certificates**
```
public/assets/certificates/
├── certificate-google-ux-design.pdf
├── certificate-meta-frontend-developer.jpg
└── certificate-aws-solutions-architect.pdf
```

### 🚧 **STEP 4: Add Your Project Assets**
```
public/assets/projects/
├── project-1/
│   ├── hero-image.jpg      # Main showcase (1920x1080px)
│   ├── mockup-desktop.jpg  # Desktop mockup (1400x900px)
│   ├── mockup-mobile.jpg   # Mobile mockup (400x800px)
│   ├── demo.mp4           # Project demonstration
│   └── preview.mp4        # Quick preview (3-5 seconds)
├── project-2/
└── project-3/
```

## ⚙️ **STEP 5: Update Your Information**

### Update Personal Details
**File:** `src/components/sections/HeroSection.tsx`
- Line 70: Change "Your Name" to your actual name
- Lines 76-81: Update your job titles
- Line 84: Update your tagline
- Lines 120-140: Update social media links

### Update About Section
**File:** `src/components/sections/AboutSection.tsx`
- Line 64: Update your name
- Lines 68-81: Write your personal bio
- Lines 19-22: Update your achievement stats

### Update Your Career Timeline
**File:** `src/components/ui/Timeline.tsx`
- Lines 21-76: Replace with your actual career journey

### Update Your Skills
**File:** `src/components/ui/SkillsConstellation.tsx`
- Lines 18-39: Replace with your actual skills and proficiency levels

### Update Your Projects
**File:** `src/components/sections/WorkSection.tsx`
- Lines 15-85: Replace sample projects with your actual projects

### Update Contact Information
**File:** `src/components/sections/ContactSection.tsx`
- Line 203: Your email address
- Line 215: Your phone number
- Line 227: Your location
- Lines 252-290: Your social media links

## 🎨 Customization

### Colors (`tailwind.config.ts`):
- `primary`: Change your brand color
- `accent`: Change your accent color

### Fonts (`src/app/globals.css`):
- Inter: Body text font
- Poppins: Heading font

## 📱 Responsive Design
- **Mobile:** 320px - 768px
- **Tablet:** 768px - 1024px
- **Desktop:** 1024px+

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically

### Other Platforms
- **Netlify:** Connect repo and deploy
- **GitHub Pages:** Use `next export`

## 🐛 Troubleshooting

### Common Issues:
1. **Three.js not loading:** Check WebGL browser support
2. **Images not showing:** Verify paths in `/public/assets/`
3. **Animations not working:** Check console for GSAP errors

## 🎯 Launch Checklist

- [ ] Replace "Your Name" with your actual name
- [ ] Add your photos to `/public/assets/images/`
- [ ] Add project images to `/public/assets/projects/`
- [ ] Update your career timeline
- [ ] Update your skills
- [ ] Update contact information
- [ ] Test on mobile and desktop
- [ ] Deploy to Vercel

---

**🎉 Ready to launch your world-class portfolio? You've got this! 🚀**
