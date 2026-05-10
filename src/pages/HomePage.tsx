import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { GlassCard } from '@/components/ui/GlassCard';
import { IconRenderer } from '@/components/ui/IconRenderer';
import { BUSINESS_INFO, SERVICES, PORTFOLIO, TESTIMONIALS, STATS } from '@/data';

export const HomePage = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full border border-[--color-brand-gold] text-[--color-brand-gold] text-sm font-semibold tracking-widest uppercase mb-6 bg-[rgba(212,175,55,0.05)]">
              {BUSINESS_INFO.tagline}
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-[1.1] tracking-tight">
              Elevate Your <span className="text-gradient">Digital Presence</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
              Premium website development, strategic branding, and data-driven marketing to scale your business into the future.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto">Start Your Project</Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="ghost" size="lg" className="w-full sm:w-auto group">
                  View Our Work 
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-[rgba(255,255,255,0.05)] bg-[rgba(10,10,10,0.5)]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1} direction="up" className="text-center">
                <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm uppercase tracking-widest text-[#a0a0a0]">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Our Services</h2>
            <p className="text-gray-400 text-lg">We provide end-to-end digital solutions designed to help your brand grow and dominate your industry.</p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, i) => (
              <AnimatedSection key={service.id} delay={i * 0.2}>
                <GlassCard className="h-full flex flex-col items-start text-left">
                  <div className="w-14 h-14 rounded-full bg-[rgba(212,175,55,0.1)] text-[--color-brand-gold] flex items-center justify-center mb-6">
                    <IconRenderer name={service.icon} size={28} />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 mb-8 flex-grow">{service.shortDescription}</p>
                  <Link to={`/services`} className="text-[--color-brand-gold] hover:text-white transition-colors flex items-center text-sm uppercase tracking-widest font-semibold mt-auto">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </Link>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/services">
              <Button variant="outline">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Split layout */}
      <section className="py-32 bg-[#020202]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="relative">
                <div className="absolute inset-0 bg-[--color-brand-gold] rounded-2xl opacity-20 blur-2xl" />
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Our Team" 
                  className="rounded-2xl relative z-10 w-full object-cover aspect-[4/5] shadow-2xl"
                />
                <GlassCard hoverEffect={false} className="absolute -bottom-8 -right-8 md:-right-12 z-20 max-w-[250px] p-6 hidden md:block">
                  <div className="font-serif text-4xl text-[--color-brand-gold] mb-2">{new Date().getFullYear() - BUSINESS_INFO.startYear}+</div>
                  <p className="text-sm text-gray-300 font-medium">Years of driving digital excellence for brands worldwide.</p>
                </GlassCard>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="left">
              <span className="text-[--color-brand-gold] text-sm uppercase tracking-widest font-bold block mb-4">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                We Build Digital <br/> Experiences That Matter
              </h2>
              <p className="text-gray-400 mb-10 text-lg">
                At {BUSINESS_INFO.name}, we don't just build websites; we build businesses. We combine technical expertise with creative strategy to deliver measurable results.
              </p>
              
              <div className="space-y-6">
                {[
                  "Result-oriented approach tailored to your business goals",
                  "Expert team with deep industry knowledge",
                  "Transparent communication and reporting",
                  "Premium quality and modern design standards"
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <CheckCircle2 className="text-[--color-brand-gold] mt-1 mr-4 flex-shrink-0" size={20} />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12">
                <Link to="/about">
                  <Button>Discover Our Story</Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Featured Work</h2>
              <p className="text-gray-400 max-w-xl">Explore our recent projects and see how we've helped businesses achieve digital success.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <Link to="/portfolio">
                <Button variant="outline">View Full Portfolio</Button>
              </Link>
            </AnimatedSection>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PORTFOLIO.slice(0, 4).map((item, i) => (
              <AnimatedSection key={item.id} delay={i * 0.1}>
                <Link to="/portfolio" className="group block relative overflow-hidden rounded-2xl w-full">
                  <div className="aspect-[4/3] w-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10 duration-500" />
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[--color-brand-gold] text-sm uppercase tracking-widest font-semibold mb-2 block object-cover">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white">{item.title}</h3>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#020202] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Client Success Stories</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <AnimatedSection key={testimonial.id} delay={i * 0.2}>
                <GlassCard className="h-full flex flex-col text-center">
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} size={20} className="text-[--color-brand-gold] fill-[--color-brand-gold] mx-1" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-lg italic mb-8 flex-grow leading-relaxed">"{testimonial.text}"</p>
                  <div>
                    <h4 className="text-white font-bold font-serif text-lg">{testimonial.name}</h4>
                    <span className="text-[--color-brand-gold] text-sm uppercase tracking-wide">{testimonial.role}</span>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden py-20 px-8 text-center bg-[#050505] border border-[rgba(212,175,55,0.2)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.1)_0%,transparent_50%)]" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Ready to Grow Your Business?</h2>
                <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">Let's discuss how we can help you achieve your digital goals and dominate your market.</p>
                <Link to="/contact">
                  <Button size="lg" className="gold-glow">Book a Free Consultation</Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
