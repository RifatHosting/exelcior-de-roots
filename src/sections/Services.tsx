import { useEffect, useRef } from 'react';
import { Layout, Layers, ShoppingCart, AppWindow, Palette, RefreshCw, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  Layout,
  Layers,
  ShoppingCart,
  AppWindow,
  Palette,
  RefreshCw,
};

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const { services } = useApp();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current?.querySelectorAll('.reveal-item') || [],
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 80,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
              delay: index * 0.1,
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-premium bg-white relative overflow-hidden noise-overlay"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div ref={titleRef} className="mb-20">
          <p className="reveal-item text-caption mb-4">What We Offer</p>
          <h2 className="reveal-item heading-section text-black mb-6">
            Our Services
          </h2>
          <p className="reveal-item text-body max-w-2xl">
            From simple landing pages to complex web applications, we deliver 
            exceptional frontend solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Layout;

            return (
              <div
                key={service.id}
                className="service-card group relative bg-white border border-gray-200 p-8 transition-all duration-500 hover:border-black hover:shadow-2xl"
                style={{ 
                  transitionTimingFunction: 'var(--ease-out-expo)',
                }}
              >
                {/* Number */}
                <div className="absolute top-6 right-6 text-6xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div className="relative w-14 h-14 bg-black flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500"
                  style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-semibold text-black mb-2 group-hover:translate-x-2 transition-transform duration-500"
                  style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                >
                  {service.title}
                </h3>
                
                <p className="relative text-2xl font-bold text-black mb-4">
                  {service.priceRange}
                </p>
                
                <p className="relative text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="relative space-y-3 mb-8">
                  {service.features.slice(0, 3).map((feature, idx) => (
                    <li 
                      key={idx} 
                      className="flex items-center text-sm text-gray-600"
                      style={{ 
                        opacity: 0,
                        animation: `fadeIn 0.5s ease forwards ${0.5 + idx * 0.1}s`
                      }}
                    >
                      <span className="w-1 h-1 bg-black mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="relative inline-flex items-center gap-2 text-sm font-medium text-black group/link"
                >
                  <span className="underline-premium">Learn More</span>
                  <ArrowUpRight className="h-4 w-4 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
                </a>

                {/* Hover Border Animation */}
                <div className="absolute inset-0 border-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
