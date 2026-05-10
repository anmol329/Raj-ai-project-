import React from 'react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { GlassCard } from '@/components/ui/GlassCard';
import { BUSINESS_INFO } from '@/data';

export const AboutPage = () => {
  return (
    <div className="pt-20 pb-32">
      {/* Header */}
      <section className="py-24 text-center bg-[rgba(10,10,10,0.5)] border-b border-[rgba(255,255,255,0.05)] relative overflow-hidden">
        <div className="absolute inset-0 bg-cinematic opacity-50" />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Our Story</h1>
            <p className="text-xl text-gray-400">Discover the passion and purpose behind {BUSINESS_INFO.name}.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Our Workspace" 
                className="rounded-2xl shadow-[0_0_40px_rgba(212,175,55,0.1)] grayscale hover:grayscale-0 transition-all duration-700"
              />
            </AnimatedSection>
            <AnimatedSection direction="left" className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <h2 className="text-3xl font-serif font-bold text-white mb-8">Who We Are</h2>
              <p>
                Founded in {BUSINESS_INFO.startYear} by {BUSINESS_INFO.owner}, {BUSINESS_INFO.name} was born from a simple idea: that premium digital experiences shouldn't be reserved for massive corporations.
              </p>
              <p>
                We are a collective of designers, developers, and strategists dedicated to building digital futures. Our approach is holistic—we don't just look at one aspect of your business, we look at the entire digital ecosystem.
              </p>
              <p>
                Based in {BUSINESS_INFO.address}, we partner with ambitious brands to create work that matters.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-[#020202]">
        <div className="container mx-auto px-6 max-w-7xl">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-white">Our Values</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { title: "Excellence", desc: "We never settle for 'good enough'. Every pixel, every line of code must meet our premium standards." },
              { title: "Transparency", desc: "Honest communication is our policy. No hidden fees, no confusing jargon." },
              { title: "Results-Driven", desc: "Beautiful design is useless if it doesn't convert. We build for performance and growth." }
            ].map((value, i) => (
              <AnimatedSection key={i} delay={i * 0.2}>
                <GlassCard className="h-full">
                  <h3 className="text-2xl font-serif font-semibold text-[--color-brand-gold] mb-4">{value.title}</h3>
                  <p className="text-gray-400">{value.desc}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
