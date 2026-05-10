import React, { useState } from 'react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { BUSINESS_INFO } from '@/data';

export const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert("Thank you for your message. We will get back to you shortly.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-20 pb-32">
      <section className="py-24 text-center bg-[rgba(10,10,10,0.5)] border-b border-[rgba(255,255,255,0.05)] relative overflow-hidden">
        <div className="absolute inset-0 bg-cinematic opacity-50" />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Contact Us</h1>
            <p className="text-xl text-gray-400">Ready to start your project? We're here to help.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <AnimatedSection direction="right">
              <h2 className="text-4xl font-serif font-bold text-white mb-8">Get In Touch</h2>
              <p className="text-gray-400 text-lg mb-12">
                Fill out the form and our team will get back to you within 24 hours. Connect with us directly via phone or email for immediate assistance.
              </p>
              
              <div className="space-y-8">
                <GlassCard hoverEffect={false} className="flex flex-col sm:flex-row items-start sm:items-center p-6 gap-6">
                  <div className="w-12 h-12 rounded-full bg-[rgba(212,175,55,0.1)] flex items-center justify-center text-[--color-brand-gold] flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="block text-gray-400 text-sm uppercase tracking-widest font-semibold mb-1">Call Us</span>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xl font-serif text-white hover:text-[--color-brand-gold] transition-colors">{BUSINESS_INFO.phone}</a>
                  </div>
                </GlassCard>
                
                <GlassCard hoverEffect={false} className="flex flex-col sm:flex-row items-start sm:items-center p-6 gap-6">
                  <div className="w-12 h-12 rounded-full bg-[rgba(212,175,55,0.1)] flex items-center justify-center text-[--color-brand-gold] flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <span className="block text-gray-400 text-sm uppercase tracking-widest font-semibold mb-1">Email Us</span>
                    <a href={`mailto:${BUSINESS_INFO.email}`} className="text-lg font-serif text-white hover:text-[--color-brand-gold] transition-colors">{BUSINESS_INFO.email}</a>
                  </div>
                </GlassCard>

                <GlassCard hoverEffect={false} className="flex flex-col sm:flex-row items-start sm:items-center p-6 gap-6">
                  <div className="w-12 h-12 rounded-full bg-[rgba(212,175,55,0.1)] flex items-center justify-center text-[--color-brand-gold] flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className="block text-gray-400 text-sm uppercase tracking-widest font-semibold mb-1">Visit Us</span>
                    <a href={BUSINESS_INFO.mapsLink} target="_blank" rel="noreferrer" className="text-lg font-serif text-white hover:text-[--color-brand-gold] transition-colors">
                      {BUSINESS_INFO.address}
                    </a>
                  </div>
                </GlassCard>
                
                <GlassCard hoverEffect={false} className="flex flex-col sm:flex-row items-start sm:items-center p-6 gap-6">
                  <div className="w-12 h-12 rounded-full bg-[rgba(212,175,55,0.1)] flex items-center justify-center text-[--color-brand-gold] flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <span className="block text-gray-400 text-sm uppercase tracking-widest font-semibold mb-1">Working Hours</span>
                    <p className="text-lg font-serif text-white">{BUSINESS_INFO.workingHours}</p>
                  </div>
                </GlassCard>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="left">
              <GlassCard className="p-8 md:p-10 border-t-4 border-t-[--color-brand-gold]">
                <h3 className="text-2xl font-serif font-bold text-white mb-8">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[--color-brand-gold] focus:ring-1 focus:ring-[--color-brand-gold] transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[--color-brand-gold] focus:ring-1 focus:ring-[--color-brand-gold] transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[--color-brand-gold] focus:ring-1 focus:ring-[--color-brand-gold] transition-colors"
                      placeholder="Project Inquiry"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-[#111] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[--color-brand-gold] focus:ring-1 focus:ring-[--color-brand-gold] transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg">
                    Send Message <Send size={18} className="ml-2" />
                  </Button>
                </form>
              </GlassCard>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </div>
  );
};
