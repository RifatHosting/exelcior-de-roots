import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline character animation
      const chars = headlineRef.current?.querySelectorAll('.char');
      if (chars) {
        gsap.fromTo(
          chars,
          {
            opacity: 0,
            y: 100,
            rotateX: -90,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.03,
            ease: 'expo.out',
            delay: 0.3,
          }
        );
      }

      // Subtitle animation
      gsap.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'expo.out',
          delay: 0.8,
        }
      );

      // CTA buttons animation
      gsap.fromTo(
        ctaRef.current?.children || [],
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'expo.out',
          delay: 1,
        }
      );

      // Stats animation
      gsap.fromTo(
        statsRef.current?.children || [],
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'expo.out',
          delay: 1.2,
        }
      );

      // Decorative elements animation
      gsap.fromTo(
        decorRef.current?.children || [],
        {
          opacity: 0,
          scale: 0,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1.5,
          stagger: 0.2,
          ease: 'expo.out',
          delay: 0.5,
        }
      );

      // Parallax scroll effect
      gsap.to(headlineRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Split text into characters
  const splitText = (text: string) => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        className="char inline-block"
        style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white noise-overlay"
    >
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Decorative Elements */}
      <div ref={decorRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large Circle */}
        <div className="absolute -top-40 -right-40 w-80 h-80 border border-gray-200 rounded-full" />
        <div className="absolute -top-32 -right-32 w-64 h-64 border border-gray-100 rounded-full" />
        
        {/* Small Circles */}
        <div className="absolute top-1/4 left-10 w-3 h-3 bg-black rounded-full" />
        <div className="absolute bottom-1/3 right-20 w-2 h-2 bg-gray-400 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-4 h-4 border border-gray-300 rounded-full" />
        
        {/* Lines */}
        <div className="absolute top-20 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-gray-200 to-transparent" />
        <div className="absolute bottom-32 right-1/3 w-24 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center pt-24">
        {/* Caption */}
        <p className="text-caption mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Frontend Development Services
        </p>

        <h1
          ref={headlineRef}
          className="heading-hero text-black mb-8"
          style={{ perspective: '1000px' }}
        >
          <span className="block">{splitText('Build Your')}</span>
          <span className="block mt-2">{splitText('Dream Website')}</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-body max-w-xl mx-auto mb-12"
        >
          Professional frontend development services starting from{' '}
          <span className="font-semibold text-black">$150</span>. We create stunning, 
          responsive websites that convert visitors into customers.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <button onClick={scrollToServices} className="btn-primary">
            <span className="flex items-center gap-2">
              View Services
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
          <button onClick={scrollToContact} className="btn-secondary">
            <span>Contact Us</span>
          </button>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-12 border-t border-gray-200">
          {[
            { value: '150+', label: 'Projects Delivered' },
            { value: '50+', label: 'Happy Clients' },
            { value: '99%', label: 'Satisfaction Rate' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-black tracking-tight">{stat.value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="scroll-indicator-premium">
          <span className="text-xs uppercase tracking-widest text-gray-400">Scroll</span>
          <div className="line" />
        </div>
      </div>
    </section>
  );
}
