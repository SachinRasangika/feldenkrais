import React from 'react';
import { motion } from 'framer-motion';
interface SectionHeadingProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  eyebrow?: string;
  centered?: boolean;
  className?: string;
  light?: boolean;
}
export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  centered = false,
  className = '',
  light = false
}: SectionHeadingProps) {
  const textColor = light ? 'text-offwhite' : 'text-slate';
  const subtitleColor = light ? 'text-offwhite/70' : 'text-slate/70';
  const eyebrowColor = light ? 'text-sage-light' : 'text-sage';
  return (
    <div
      className={`mb-16 md:mb-24 ${centered ? 'text-center' : ''} ${className}`}>
      
      {eyebrow &&
      <motion.span
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true,
          margin: '-100px'
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}
        className={`block text-xs uppercase tracking-[0.2em] font-medium mb-6 ${eyebrowColor}`}>
        
          — {eyebrow}
        </motion.span>
      }
      <motion.h2
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true,
          margin: '-100px'
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut',
          delay: eyebrow ? 0.1 : 0
        }}
        className={`text-4xl md:text-6xl lg:text-7xl font-serif ${textColor} mb-6 tracking-tight leading-[1.1]`}>
        
        {title}
      </motion.h2>
      {subtitle &&
      <motion.p
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true,
          margin: '-100px'
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut',
          delay: eyebrow ? 0.2 : 0.1
        }}
        className={`text-lg md:text-2xl ${subtitleColor} max-w-3xl font-light leading-relaxed`}
        style={{
          margin: centered ? '0 auto' : '0'
        }}>
        
          {subtitle}
        </motion.p>
      }
    </div>);

}