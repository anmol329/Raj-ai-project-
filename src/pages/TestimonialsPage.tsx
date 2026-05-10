import React from 'react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { GlassCard } from '@/components/ui/GlassCard';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data';

export const TestimonialsPage = () => {
  return (
    <div className="pt-20 pb-32">
      <section className="py-24 text-center bg-[rgba(10,10,10,0.5)] border-b border-[rgba(255,255,255,0.05)] relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.1)_0%,transparent_50%)] w-full h-full" />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Client Reviews</h1>
            <p className="text-xl text-gray-400">Don't just take our word for it. Hear what our partners have to say.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <AnimatedSection key={testimonial.id} delay={i * 0.1}>
                <GlassCard className="h-full relative">
                  <Quote className="absolute top-6 right-6 text-[rgba(212,175,55,0.1)] w-16 h-16" />
                  <div className="flex mb-6 relative z-10">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} size={20} className="text-[--color-brand-gold] fill-[--color-brand-gold] mr-1" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-lg md:text-xl italic mb-10 leading-relaxed relative z-10">"{testimonial.text}"</p>
                  <div className="border-t border-[rgba(255,255,255,0.05)] pt-6 relative z-10">
                    <h4 className="text-white font-bold font-serif text-xl mb-1">{testimonial.name}</h4>
                    <span className="text-[--color-brand-gold] text-sm uppercase tracking-widest">{testimonial.role}</span>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
