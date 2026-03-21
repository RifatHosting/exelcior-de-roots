import { useEffect, useRef } from 'react';
import { MessageCircle, PenTool, Code, Rocket } from 'lucide-react';
import { processSteps } from '@/data/siteData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  MessageCircle,
  PenTool,
  Code,
  Rocket,
};

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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

      // Line animation
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Steps animation
      const steps = stepsRef.current?.querySelectorAll('.process-step');
      if (steps) {
        steps.forEach((step, index) => {
          gsap.fromTo(
            step,
            {
              opacity: 0,
              x: index % 2 === 0 ? -60 : 60,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-premium bg-white relative overflow-hidden noise-overlay"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-gray-50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-24">
          <p className="reveal-item text-caption mb-4">How We Work</p>
          <h2 className="reveal-item heading-section text-black mb-6">
            Our Process
          </h2>
          <p className="reveal-item text-body max-w-2xl mx-auto">
            A streamlined approach to delivering exceptional results. 
            From concept to launch, we've got you covered.
          </p>
        </div>

        {/* Process Steps */}
        <div ref={stepsRef} className="relative">
          {/* Center Line - Desktop Only */}
          <div 
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden lg:block origin-top"
          />

          {/* Steps */}
          <div className="space-y-16 lg:space-y-0">
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon] || MessageCircle;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={step.id}
                  className={`process-step relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                    index !== 0 ? 'lg:mt-16' : ''
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${isLeft ? 'lg:pr-16 lg:text-right' : 'lg:col-start-2 lg:pl-16'} mb-8 lg:mb-0`}
                  >
                    <div className={`flex items-center gap-4 mb-4 ${isLeft ? 'lg:justify-end' : ''}`}>
                      <span className="text-5xl font-bold text-gray-200">
                        {String(step.number).padStart(2, '0')}
                      </span>
                      <h3 className="text-2xl font-semibold text-black">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed max-w-md">
                      {step.description}
                    </p>
                  </div>

                  {/* Icon - Center */}
                  <div 
                    className={`hidden lg:flex absolute left-1/2 top-0 -translate-x-1/2`}
                  >
                    <div className="relative w-20 h-20 bg-black flex items-center justify-center">
                      <Icon className="h-8 w-8 text-white" />
                      
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 bg-black animate-ping opacity-20" />
                    </div>
                  </div>

                  {/* Mobile Icon */}
                  <div className="lg:hidden mb-4">
                    <div className="w-16 h-16 bg-black flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className={`hidden lg:block ${isLeft ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
