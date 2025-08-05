import React, { useEffect, useRef } from 'react';
import { PlayCircle } from 'lucide-react';

interface TextVideoItem {
  heading: string;
  subheading?: string;
  body: string;
  cta: string;
  highlight?: string;
  ctaSecondary?: string;
}

interface TextVideoSectionProps {
  items: TextVideoItem[];
}

export const TextVideoSection = ({ items }: TextVideoSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animatedElements = entry.target.querySelectorAll('.animate-on-scroll');
            animatedElements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-in');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-[#E0F9F5] to-[#C8F3EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {items.map((item, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
              {isEven ? (
                <>
                  {/* Text Content - Left */}
                  <div className="space-y-6 animate-on-scroll opacity-0 translate-y-4 transition-all duration-600 ease-out">
                    {item.subheading && (
                      <p className="text-[#58C9B9] font-semibold text-lg">{item.subheading}</p>
                    )}
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                      {item.heading.includes('Dhikrly') ? (
                        <>
                          {item.heading.split('Dhikrly')[0]}
                          <span className="text-[#58C9B9]">Dhikrly</span>
                          {item.heading.split('Dhikrly')[1]}
                        </>
                      ) : (
                        item.heading
                      )}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {item.body}
                    </p>
                    
                    {item.highlight && (
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-gray-600 font-medium">{item.highlight}</span>
                      </div>
                    )}
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                        {item.cta}
                      </button>
                      {item.ctaSecondary && (
                        <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                          {item.ctaSecondary}
                        </button>
                      )}
                      {!item.ctaSecondary && (
                        <button className="text-[#58C9B9] font-semibold hover:text-[#4AB5A5] transition-colors">
                          {item.cta} →
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Video Container - Right */}
                  <div className="relative animate-on-scroll opacity-0 translate-x-8 transition-all duration-600 ease-out">
                    <div className="bg-gradient-to-br from-[#58C9B9] to-[#4AB5A5] rounded-3xl p-8 shadow-2xl">
                      <div className="bg-black rounded-2xl aspect-[9/16] w-72 mx-auto relative overflow-hidden">
                        <div className="w-full h-full bg-gray-400 flex items-center justify-center">
                          <PlayCircle className="w-16 h-16 text-gray-600" />
                        </div>
                        <div className="absolute inset-0 border-4 border-black rounded-2xl pointer-events-none"></div>
                        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Video Container - Left */}
                  <div className="relative animate-on-scroll opacity-0 -translate-x-8 transition-all duration-600 ease-out">
                    <div className="bg-gradient-to-br from-[#58C9B9] to-[#4AB5A5] rounded-3xl p-8 shadow-2xl">
                      <div className="bg-black rounded-2xl aspect-[9/16] w-72 mx-auto relative overflow-hidden">
                        <div className="w-full h-full bg-gray-400 flex items-center justify-center">
                          <PlayCircle className="w-16 h-16 text-gray-600" />
                        </div>
                        <div className="absolute inset-0 border-4 border-black rounded-2xl pointer-events-none"></div>
                        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>

                  {/* Text Content - Right */}
                  <div className="space-y-6 animate-on-scroll opacity-0 translate-y-4 transition-all duration-600 ease-out delay-100">
                    {item.subheading && (
                      <p className="text-[#58C9B9] font-semibold text-lg">{item.subheading}</p>
                    )}
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                      {item.heading}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {item.body}
                    </p>
                    <button className="text-[#58C9B9] font-semibold hover:text-[#4AB5A5] transition-colors">
                      {item.cta} →
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};