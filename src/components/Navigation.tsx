import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { navItems } from '@/data/siteData';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { settings } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-premium py-4'
            : 'bg-transparent py-6'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-10 h-10 bg-black flex items-center justify-center overflow-hidden">
                <span className="text-white font-bold text-lg relative z-10">
                  {settings.siteName.charAt(0)}
                </span>
                <div className="absolute inset-0 bg-gray-800 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" 
                  style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                />
              </div>
              <span className="text-lg font-semibold text-black tracking-tight hidden sm:block">
                {settings.siteName}
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="relative text-sm font-medium text-gray-600 hover:text-black transition-colors duration-300 group"
                  style={{ 
                    transitionDelay: `${index * 25}ms`,
                    letterSpacing: '0.02em'
                  }}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300" 
                    style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                  />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="btn-primary text-sm"
              >
                <span>Get Started</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-5">
                <span 
                  className={`absolute left-0 w-full h-0.5 bg-black transition-all duration-300 ${
                    isMobileMenuOpen ? 'top-2 rotate-45' : 'top-0'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                />
                <span 
                  className={`absolute left-0 top-2 w-full h-0.5 bg-black transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                />
                <span 
                  className={`absolute left-0 w-full h-0.5 bg-black transition-all duration-300 ${
                    isMobileMenuOpen ? 'top-2 -rotate-45' : 'top-4'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
        >
          <div className="p-6 pt-20">
            <div className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-2xl font-medium text-black py-4 border-b border-gray-100 hover:pl-4 transition-all duration-300"
                  style={{ 
                    transitionDelay: `${index * 50}ms`,
                    transitionTimingFunction: 'var(--ease-out-expo)'
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-8">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="btn-primary w-full text-center"
              >
                <span>Get Started</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
