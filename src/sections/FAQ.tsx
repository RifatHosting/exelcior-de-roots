import { useEffect, useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { faqs } = useApp();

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

      // FAQ items animation
      const items = itemsRef.current?.querySelectorAll('.faq-item');
      if (items) {
        items.forEach((item, index) => {
          gsap.fromTo(
            item,
            {
              opacity: 0,
              y: 40,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: item,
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

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="section-premium bg-gray-50 relative overflow-hidden noise-overlay"
    >
      <div className="max-w-3xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="reveal-item text-caption mb-4">FAQ</p>
          <h2 className="reveal-item heading-section text-black mb-6">
            Common Questions
          </h2>
          <p className="reveal-item text-body">
            Everything you need to know about our services.
          </p>
        </div>

        {/* FAQ Items */}
        <div ref={itemsRef} className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className={`faq-item bg-white border transition-all duration-500 ${
                openIndex === index ? 'border-black' : 'border-gray-200 hover:border-gray-300'
              }`}
              style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-6 text-left"
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-black pr-8">{faq.question}</span>
                <div className={`flex-shrink-0 w-8 h-8 border flex items-center justify-center transition-all duration-300 ${
                  openIndex === index ? 'bg-black border-black' : 'border-gray-300'
                }`}>
                  {openIndex === index ? (
                    <Minus className={`h-4 w-4 ${openIndex === index ? 'text-white' : 'text-black'}`} />
                  ) : (
                    <Plus className="h-4 w-4 text-black" />
                  )}
                </div>
              </button>

              <div
                className={`grid transition-all duration-500 ${
                  openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
                style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-6">Still have questions?</p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary"
          >
            <span>Contact Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
