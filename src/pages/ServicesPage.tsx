import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { IconRenderer } from '@/components/ui/IconRenderer';
import { SERVICES } from '@/data';

export const ServicesPage = () => {
  return (
    <div className="pt-20 pb-32">
      <section className="py-24 text-center bg-[rgba(10,10,10,0.5)] border-b border-[rgba(255,255,255,0.05)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_60%)]" />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Our Services</h1>
            <p className="text-xl text-gray-400">Comprehensive digital solutions engineered for scale and impact.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="space-y-32">
            {SERVICES.map((service, index) => (
              <div key={service.id} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
                <AnimatedSection direction={index % 2 !== 0 ? 'left' : 'right'} className="w-full md:w-1/2">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                     {/* Using a placeholder visual since we don't have images for each service, a luxury gradient block is a good fallback */}
                     <div className="absolute inset-0 bg-gradient-to-tr from-[#050505] to-[#1a1a1a] p-12 flex items-center justify-center border border-[rgba(212,175,55,0.2)] rounded-2xl group-hover:border-[rgba(212,175,55,0.5)] transition-colors">
                        <IconRenderer name={service.icon} size={100} className="text-[--color-brand-gold] opacity-80 group-hover:scale-110 transition-transform duration-500" />
                     </div>
                  </div>
                </AnimatedSection>
                
                <AnimatedSection direction={index % 2 !== 0 ? 'right' : 'left'} className="w-full md:w-1/2 space-y-6">
                  <span className="text-[--color-brand-gold] text-sm font-bold tracking-widest uppercase block mb-2 text-gradient">Service {index + 1}</span>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">{service.title}</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">{service.description}</p>
                  
                  <div className="py-6">
                    <h4 className="text-white font-semibold mb-4 tracking-wide font-serif">Key Features</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-gray-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-[--color-brand-gold] mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <GlassCard className="p-6 !border-l-4 !border-l-[--color-brand-gold] rounded-none">
                    <p className="text-gray-300"><span className="text-white font-semibold mr-2">Benefit:</span>{service.benefits}</p>
                  </GlassCard>

                  <div className="pt-4">
                     <Link to="/contact">
                       <Button variant="outline">Request Pricing</Button>
                     </Link>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
