import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className,
  hoverEffect = true
}) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        "glass-card rounded-2xl p-8 relative overflow-hidden group",
        hoverEffect && "hover:border-[rgba(212,175,55,0.3)] transition-colors duration-300",
        className
      )}
    >
      {/* Subtle shine effect on hover */}
      {hoverEffect && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-[rgba(212,175,55,0.05)] to-transparent" />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
