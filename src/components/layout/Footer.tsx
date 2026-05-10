import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Instagram, Facebook, Youtube, Linkedin, Twitter } from 'lucide-react';
import { BUSINESS_INFO, SOCIAL_LINKS } from '@/data';

export const Footer = () => {
  return (
    <footer className="bg-[#020202] pt-20 pb-10 border-t border-[rgba(212,175,55,0.1)]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[--color-brand-gold-dark] to-[--color-brand-gold-light] flex items-center justify-center text-black font-bold text-xl">
                R
              </div>
              <span className="font-serif font-semibold text-xl tracking-wide text-white">
                {BUSINESS_INFO.name}
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {BUSINESS_INFO.tagline}. {BUSINESS_INFO.description}
            </p>
            <div className="flex items-center gap-4">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[--color-brand-gray] flex items-center justify-center text-white hover:bg-[--color-brand-gold] hover:text-black transition-colors">
                <Instagram size={18} />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[--color-brand-gray] flex items-center justify-center text-white hover:bg-[--color-brand-gold] hover:text-black transition-colors">
                <Facebook size={18} />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[--color-brand-gray] flex items-center justify-center text-white hover:bg-[--color-brand-gold] hover:text-black transition-colors">
                <Linkedin size={18} />
              </a>
              <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[--color-brand-gray] flex items-center justify-center text-white hover:bg-[--color-brand-gold] hover:text-black transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 font-serif tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Portfolio', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-[--color-brand-gold] transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 font-serif tracking-wider">Our Services</h4>
            <ul className="space-y-4">
              {['Website Development', 'SEO Optimization', 'Social Media Marketing', 'Brand Identity', 'Video Editing'].map((service) => (
                <li key={service}>
                  <Link 
                    to="/services"
                    className="text-gray-400 hover:text-[--color-brand-gold] transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 font-serif tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[--color-brand-gold] flex-shrink-0 mt-1" size={18} />
                <a href={BUSINESS_INFO.mapsLink} target="_blank" rel="noreferrer" className="text-gray-400 text-sm hover:text-white transition-colors">
                  {BUSINESS_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[--color-brand-gold] flex-shrink-0" size={18} />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gray-400 text-sm hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[--color-brand-gold] flex-shrink-0" size={18} />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-400 text-sm hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-[rgba(255,255,255,0.05)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
