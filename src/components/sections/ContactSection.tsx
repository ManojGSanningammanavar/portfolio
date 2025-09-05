'use client';

import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { User, Mail, MessageSquare, Send, Github, Linkedin, Twitter, MapPin, Phone, Clock, CheckCircle } from 'lucide-react';
import { AnimatedInput, AnimatedTextArea } from '@/components/ui/AnimatedInput';
import MagneticButton from '@/components/ui/MagneticButton';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { prefersReducedMotion } from '@/lib/utils';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const sectionRef = useScrollAnimation();
  const titleRef = useStaggerAnimation(0.1);
  const formRef = useStaggerAnimation(0.15);
  const contactInfoRef = useStaggerAnimation(0.2);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Animate paper airplane
    if (buttonRef.current && !prefersReducedMotion()) {
      const icon = buttonRef.current.querySelector('.send-icon');
      if (icon) {
        gsap.to(icon, {
          x: 100,
          y: -20,
          rotation: 12,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        });
      }
    }

    // Simulate API call (replace with your actual submission logic)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      
      // Reset form after success message
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      // Handle error (show error message to user)
    } finally {
      setIsSubmitting(false);
      
      // Reset button animation
      if (buttonRef.current && !prefersReducedMotion()) {
        const icon = buttonRef.current.querySelector('.send-icon');
        if (icon) {
          gsap.set(icon, { x: 0, y: 0, rotation: 0, opacity: 1 });
        }
      }
    }
  };

  const handleInputChange = (field: keyof ContactForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section 
      id="contact"
      ref={sectionRef}
      className="py-24 bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's create something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div ref={formRef}>
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-8">Send me a message</h3>
              
              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-900/50 border border-green-700 rounded-xl">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <p className="text-green-300 font-medium">Message sent successfully! I'll get back to you soon.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <AnimatedInput
                  label="Your Name"
                  type="text"
                  value={form.name}
                  onChange={handleInputChange('name')}
                  error={errors.name}
                  icon={<User className="w-4 h-4" />}
                  required
                />

                <AnimatedInput
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={handleInputChange('email')}
                  error={errors.email}
                  icon={<Mail className="w-4 h-4" />}
                  required
                />

                <AnimatedTextArea
                  label="Your Message"
                  value={form.message}
                  onChange={handleInputChange('message')}
                  error={errors.message}
                  icon={<MessageSquare className="w-4 h-4" />}
                  rows={5}
                  required
                />

                <button
                  ref={buttonRef}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-900 border-t-transparent mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 ml-2 send-icon" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div ref={contactInfoRef} className="space-y-8">
            {/* Quick Contact */}
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/20 rounded-xl">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a 
                      href="mailto:manojsanningammanavar@gmail.com" 
                      className="text-white hover:text-blue-400 transition-colors duration-200"
                    >
                      manojsanningammanavar@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/20 rounded-xl">
                    <Phone className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <a 
                      href="tel:+916361265805" 
                      className="text-white hover:text-green-400 transition-colors duration-200"
                    >
                      +91 636 1265 805
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-500/20 rounded-xl">
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">Bengaluru, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-500/20 rounded-xl">
                    <Clock className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Response Time</p>
                    <p className="text-white">Usually within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Follow Me</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://github.com/manojsanningammanavar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-gray-700 rounded-xl hover:bg-gray-600 transition-all duration-300 group"
                >
                  <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200" />
                  <span className="text-gray-400 group-hover:text-white text-sm transition-colors duration-200">GitHub</span>
                </a>

                <a
                  href="https://linkedin.com/in/manojsanningammanavar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-gray-700 rounded-xl hover:bg-gray-600 transition-all duration-300 group"
                >
                  <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors duration-200" />
                  <span className="text-gray-400 group-hover:text-white text-sm transition-colors duration-200">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-green-900/50 border border-green-700 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <div>
                  <p className="text-white font-semibold">Available for new projects</p>
                  <p className="text-green-200 text-sm">Let's discuss your next big idea!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
