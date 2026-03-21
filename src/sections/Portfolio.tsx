import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { portfolio } = useApp();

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

      // Slider animation
      gsap.fromTo(
        sliderRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sliderRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % portfolio.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + portfolio.length) % portfolio.length);
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="section-premium bg-black relative overflow-hidden noise-overlay"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div ref={titleRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <p className="reveal-item text-caption text-gray-500 mb-4">Our Work</p>
            <h2 className="reveal-item heading-section text-white mb-4">
              Featured Projects
            </h2>
            <p className="reveal-item text-gray-400 max-w-xl">
              See what we've built for our clients. Each project is crafted with 
              attention to detail and modern best practices.
            </p>
          </div>

          {/* Navigation */}
          <div className="reveal-item flex gap-3 mt-8 lg:mt-0">
            <button
              onClick={prevSlide}
              className="w-14 h-14 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
              style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              aria-label="Previous project"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-14 h-14 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
              style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              aria-label="Next project"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Project Slider */}
        <div ref={sliderRef} className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-700"
            style={{ 
              transform: `translateX(-${currentIndex * 100}%)`,
              transitionTimingFunction: 'var(--ease-out-expo)'
            }}
          >
            {portfolio.map((item, index) => (
              <div
                key={item.id}
                className="w-full flex-shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden group">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-white text-black text-xs uppercase tracking-widest font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center">
                  <span className="text-gray-500 text-sm mb-4">
                    {String(index + 1).padStart(2, '0')} / {String(portfolio.length).padStart(2, '0')}
                  </span>
                  
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-8">
                    <p className="text-caption text-gray-500 mb-4">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 border border-white/20 text-white text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-3 text-white group/link"
                  >
                    <span className="relative">
                      Start Similar Project
                      <span className="absolute -bottom-1 left-0 w-full h-px bg-white transform scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 origin-left" 
                        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
                      />
                    </span>
                    <ArrowRight className="h-5 w-5 transform group-hover/link:translate-x-2 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {portfolio.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1 transition-all duration-500 ${
                index === currentIndex ? 'w-12 bg-white' : 'w-6 bg-white/30'
              }`}
              style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              aria-label={`Go to project ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
