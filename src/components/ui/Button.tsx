import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[--color-brand-gold] focus:ring-offset-2 focus:ring-offset-[--color-brand-black] disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-gradient-to-r from-[--color-brand-gold-dark] to-[--color-brand-gold-light] text-[--color-brand-black] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]",
      secondary: "bg-[--color-brand-gray] text-white hover:bg-[#2a2a2a] border border-[--color-brand-gray] hover:border-[rgba(212,175,55,0.3)]",
      outline: "border border-[--color-brand-gold] text-[--color-brand-gold] hover:bg-[rgba(212,175,55,0.1)]",
      ghost: "text-white hover:text-[--color-brand-gold] hover:bg-white/5",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs tracking-wider uppercase",
      md: "h-11 px-8 text-sm tracking-wide",
      lg: "h-14 px-10 text-base tracking-wide",
    };

    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
