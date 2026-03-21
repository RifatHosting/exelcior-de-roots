import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Send, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { settings, addOrder } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = contentRef.current?.querySelectorAll('.reveal-item');
      if (elements) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    addOrder({
      serviceId: formData.service || 'custom',
      serviceName: formData.service || 'Custom Project',
      customerName: formData.name,
      customerEmail: formData.email,
      message: formData.message,
      status: 'pending',
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', service: '', message: '' });

    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-premium bg-black relative overflow-hidden noise-overlay"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-px h-32 bg-gradient-to-b from-white/20 to-transparent" />
      <div className="absolute bottom-20 right-20 w-32 h-px bg-gradient-to-r from-transparent to-white/20" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative" ref={contentRef}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="reveal-item text-caption text-gray-500 mb-4">Get In Touch</p>
          <h2 className="reveal-item heading-section text-white mb-6">
            Ready to Start?
          </h2>
          <p className="reveal-item text-gray-400 max-w-xl mx-auto">
            Get a free consultation and quote. Let's bring your vision to life.
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="reveal-item bg-white/5 backdrop-blur-sm border border-white/10 p-8 lg:p-12"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-white flex items-center justify-center mx-auto mb-6">
                <Check className="h-10 w-10 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
              <p className="text-gray-400">
                We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="input-premium"
                  placeholder="John Doe"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="input-premium"
                  placeholder="john@example.com"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="service" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                  Service Interested In
                </label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-700 text-white focus:outline-none focus:border-white transition-colors duration-300 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-black">Select a service</option>
                  <option value="Landing Page" className="bg-black">Landing Page ($150 - $350)</option>
                  <option value="Multi-Page Website" className="bg-black">Multi-Page Website ($300 - $800)</option>
                  <option value="E-commerce" className="bg-black">E-commerce Frontend ($500 - $1500)</option>
                  <option value="Web Application" className="bg-black">Web Application ($800 - $2500)</option>
                  <option value="UI/UX Design" className="bg-black">UI/UX Design ($200 - $600)</option>
                  <option value="Website Redesign" className="bg-black">Website Redesign ($250 - $700)</option>
                  <option value="Custom Project" className="bg-black">Custom Project</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                  Project Details
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors duration-300 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-white text-black font-medium flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Get Free Quote
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Alternative Contact */}
        <div className="reveal-item text-center mt-12">
          <p className="text-gray-500 text-sm">
            Or email us directly at{' '}
            <a
              href={`mailto:${settings.email}`}
              className="text-white hover:underline inline-flex items-center gap-2"
            >
              {settings.email}
              <Send className="h-4 w-4" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
