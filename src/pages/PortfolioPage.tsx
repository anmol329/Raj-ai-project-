import React from 'react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { PORTFOLIO } from '@/data';

export const PortfolioPage = () => {
  return (
    <div className="pt-20 pb-32">
      <section className="py-24 text-center bg-[rgba(10,10,10,0.5)] border-b border-[rgba(255,255,255,0.05)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Our Portfolio</h1>
            <p className="text-xl text-gray-400">Award-winning work that drives real business growth.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PORTFOLIO.map((item, i) => (
              <AnimatedSection key={item.id} delay={i * 0.1}>
                <div className="group block relative overflow-hidden rounded-2xl w-full">
                  <div className="aspect-[4/3] w-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors z-10 duration-500" />
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out grayscale group-hover:grayscale-0"
                    />
                  </div>
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                    <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-[--color-brand-gold] text-xs uppercase tracking-widest font-semibold block">
                          {item.category}
                        </span>
                        <span className="text-gray-400 text-sm font-medium tracking-wide">
                          Client: {item.client}
                        </span>
                      </div>
                      <h3 className="text-3xl font-serif font-bold text-white mb-4">{item.title}</h3>
                      <p className="text-gray-300 flex-grow opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 border-l-2 border-[--color-brand-gold] pl-4">
                        {item.results}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
