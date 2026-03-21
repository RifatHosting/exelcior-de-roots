import { useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { navItems } from '@/data/siteData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { settings } = useApp();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const columns = contentRef.current?.querySelectorAll('.footer-column');
      if (columns) {
        gsap.fromTo(
          columns,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { name: 'Facebook', href: settings.socialLinks.facebook },
    { name: 'Twitter', href: settings.socialLinks.twitter },
    { name: 'Instagram', href: settings.socialLinks.instagram },
    { name: 'LinkedIn', href: settings.socialLinks.linkedin },
    { name: 'GitHub', href: settings.socialLinks.github },
  ].filter((link) => link.href);

  return (
    <footer ref={footerRef} className="bg-black text-white relative overflow-hidden">
      {/* Top Border Animation */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div ref={contentRef} className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="footer-column lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white flex items-center justify-center">
                <span className="text-black font-bold text-lg">
                  {settings.siteName.charAt(0)}
                </span>
              </div>
              <span className="text-xl font-semibold">{settings.siteName}</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              Professional frontend development services. We build stunning, 
              responsive websites that convert visitors into customers.
            </p>
            
            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors duration-300"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-6">Navigation</h3>
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-6">Services</h3>
            <ul className="space-y-4">
              {[
                'Landing Page',
                'Multi-Page Website',
                'E-commerce',
                'Web Application',
                'UI/UX Design',
                'Website Redesign',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-6">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-gray-400 hover:text-white transition-colors duration-300 inline-flex items-center gap-3"
                >
                  <Mail className="h-4 w-4" />
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.phone}`}
                  className="text-gray-400 hover:text-white transition-colors duration-300 inline-flex items-center gap-3"
                >
                  <Phone className="h-4 w-4" />
                  {settings.phone}
                </a>
              </li>
              {settings.address && (
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  {settings.address}
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
