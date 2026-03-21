import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { pricingPlans } from '@/data/siteData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
      const cards = cardsRef.current?.querySelectorAll('.pricing-card');
      if (cards) {
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 80,
              rotateY: index === 0 ? -15 : index === 2 ? 15 : 0,
            },
            {
              opacity: 1,
              y: 0,
              rotateY: 0,
              duration: 1,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
              delay: index * 0.15,
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="section-premium bg-gray-50 relative overflow-hidden noise-overlay"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="reveal-item text-caption mb-4">Pricing</p>
          <h2 className="reveal-item heading-section text-black mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="reveal-item text-body max-w-2xl mx-auto">
            Choose the perfect plan for your project. No hidden fees, 
            no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
          style={{ perspective: '1000px' }}
        >
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card relative p-8 lg:p-10 transition-all duration-500 ${
                plan.popular
                  ? 'bg-black text-white scale-105 shadow-2xl z-10'
                  : 'bg-white border border-gray-200 text-black hover:border-black hover:shadow-xl'
              }`}
              style={{ 
                transitionTimingFunction: 'var(--ease-out-expo)',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-6 py-2 bg-white text-black text-xs uppercase tracking-widest font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className={`text-lg font-medium mb-4 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                      /project
                    </span>
                  )}
                </div>
                <p className={`text-sm mt-3 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div className={`w-full h-px mb-8 ${plan.popular ? 'bg-white/20' : 'bg-gray-200'}`} />

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-5 h-5 flex items-center justify-center mt-0.5 ${
                      plan.popular ? 'bg-white/20' : 'bg-black'
                    }`}>
                      <Check className={`h-3 w-3 ${plan.popular ? 'text-white' : 'text-white'}`} />
                    </div>
                    <span className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={scrollToContact}
                className={`w-full py-4 font-medium transition-all duration-300 ${
                  plan.popular
                    ? 'bg-white text-black hover:bg-gray-100'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
                style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Custom Project Note */}
        <div className="text-center mt-16">
          <p className="text-gray-500">
            Need something custom?{' '}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToContact();
              }}
              className="text-black font-medium underline-premium"
            >
              Let's discuss your project
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
