import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
/**
 * Feldenkrais Institute — Design System Primitives
 * Use these across every marketing page for guaranteed consistency.
 *
 * Tokens:
 *  bg-offwhite (canvas)  |  bg-slate (dark slab)  |  bg-clay (warm slab)
 *  text-slate (primary)  |  text-sage (accent)    |  text-clay (warm accent)
 *
 * Curated Unsplash image set — pass via <Hero image=... /> or <Section.Image>.
 *  These are pre-vetted, on-brand somatic/movement images:
 */
export const IMAGES = {
  // Wide hero / banner imagery
  /** Homepage immersive hero — calm, floor-based mindful movement (Awareness Through Movement tone). */
  heroHome:
  'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=85&w=2400',
  heroFlow:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=2400',
  heroStillness:
  'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=2400',
  heroPractice:
  'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=2400',
  heroLight:
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2400',
  heroStudio:
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=2400',
  // Editorial / portrait
  practitioner:
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1600',
  teacher:
  'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&q=80&w=1600',
  reading:
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=1600',
  // Programs
  training:
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1600',
  seminar:
  'https://images.unsplash.com/photo-1593810451137-5dc55105dace?auto=format&fit=crop&q=80&w=1600',
  classes:
  'https://images.unsplash.com/photo-1552674605-15cff24f3635?auto=format&fit=crop&q=80&w=1600',
  // Lessons / inside the platform
  lessonPelvis:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1200',
  lessonBack:
  'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&q=80&w=1200',
  lessonWalking:
  'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=1200',
  lessonBreath:
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200',
  // Editorial textures
  texture:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1600'
};
/* -------------------------------------------------------------- */
/* Container — consistent max-width & responsive horizontal padding */
/* -------------------------------------------------------------- */
export function Container({
  children,
  className = '',
  size = 'default'




}: {children: React.ReactNode;className?: string;size?: 'tight' | 'default' | 'wide';}) {
  const widths = {
    tight: 'max-w-4xl',
    default: 'max-w-7xl',
    wide: 'max-w-[1400px]'
  };
  return (
    <div
      className={`${widths[size]} mx-auto px-5 sm:px-8 lg:px-12 ${className}`}>
      
      {children}
    </div>);

}
/* -------------------------------------------------------------- */
/* Section — vertical rhythm wrapper. Always py-20/24/28           */
/* tone="light" (offwhite), "warm" (clay tint), "dark" (slate)     */
/* -------------------------------------------------------------- */
export function Section({
  children,
  tone = 'light',
  spacing = 'default',
  className = '',
  id






}: {children: React.ReactNode;tone?: 'light' | 'warm' | 'dark' | 'cream';spacing?: 'tight' | 'default' | 'spacious';className?: string;id?: string;}) {
  const tones = {
    light: 'bg-offwhite text-slate',
    cream: 'bg-[#F4F1EA] text-slate',
    warm: 'bg-clay text-offwhite',
    dark: 'bg-slate text-offwhite'
  };
  const spacings = {
    tight: 'py-16 md:py-20',
    default: 'py-20 md:py-28 lg:py-32',
    spacious: 'py-24 md:py-32 lg:py-40'
  };
  return (
    <section
      id={id}
      className={`${tones[tone]} ${spacings[spacing]} relative overflow-hidden ${className}`}>
      
      {children}
    </section>);

}
/* -------------------------------------------------------------- */
/* Eyebrow — small uppercase label that precedes section titles    */
/* -------------------------------------------------------------- */
export function Eyebrow({
  children,
  light = false,
  className = ''




}: {children: React.ReactNode;light?: boolean;className?: string;}) {
  const color = light ? 'text-sage-light' : 'text-sage';
  return (
    <motion.span
      initial={{
        opacity: 0,
        y: 10
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-50px'
      }}
      transition={{
        duration: 0.6,
        ease: 'easeOut'
      }}
      className={`inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.25em] font-medium ${color} ${className}`}>
      
      <span className={`w-6 h-px ${light ? 'bg-sage-light' : 'bg-sage'}`} />
      {children}
    </motion.span>);

}
/* -------------------------------------------------------------- */
/* PillBadge — status / live indicator pill with optional dot      */
/* -------------------------------------------------------------- */
export function PillBadge({
  children,
  dot = false,
  tone = 'light',
  className = ''





}: {children: React.ReactNode;dot?: boolean;tone?: 'light' | 'dark' | 'sage' | 'clay';className?: string;}) {
  const tones = {
    light: 'bg-offwhite/10 text-offwhite border border-offwhite/20',
    dark: 'bg-slate/5 text-slate border border-slate/10',
    sage: 'bg-sage/15 text-sage border border-sage/20',
    clay: 'bg-clay/15 text-clay border border-clay/20'
  };
  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-medium ${tones[tone]} ${className}`}>
      
      {dot &&
      <span className="relative flex w-1.5 h-1.5">
          <span className="absolute inset-0 rounded-full bg-sage animate-ping opacity-60" />
          <span className="relative w-1.5 h-1.5 rounded-full bg-sage" />
        </span>
      }
      {children}
    </span>);

}
/* -------------------------------------------------------------- */
/* Hero — clean, consistent hero banner used by every page         */
/* Variants: split (image right), centered, immersive (full bg)    */
/* -------------------------------------------------------------- */
interface HeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  image: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  variant?: 'split' | 'centered' | 'immersive';
  align?: 'left' | 'center';
  /** Extra sage/clay wash on immersive heroes (e.g. homepage). */
  immersiveTint?: boolean;
  /** Immersive only: cycle these backgrounds (e.g. homepage carousel). */
  immersiveRotatingImages?: string[];
  /** Immersive only: ms between slides (default 5000). */
  immersiveRotateIntervalMs?: number;
}

function ImmersiveHero({
  slides,
  rotateMs,
  immersiveTint,
  eyebrow,
  title,
  subtitle,
  badge,
  actions,
  align
}: {
  slides: string[];
  rotateMs: number;
  immersiveTint: boolean;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  align: 'left' | 'center';
}) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      rotateMs
    );
    return () => window.clearInterval(id);
  }, [slides.length, rotateMs]);

  return (
    <section className="relative w-full bg-slate text-offwhite overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      <div className="absolute inset-0">
        {slides.map((src, i) =>
        <img
          key={src}
          src={src}
          alt=""
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${i === active ? 'opacity-100 z-[1]' : 'opacity-0 z-0'}`} />

        )}
        <div className="absolute inset-0 z-[2] bg-black/45 pointer-events-none" />
        <div className={`absolute inset-0 z-[2] pointer-events-none ${immersiveTint ? 'bg-slate/88' : 'bg-slate/75'}`} />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-slate/55 via-slate/40 to-slate pointer-events-none" />
        {immersiveTint &&
        <>
            <div className="absolute inset-0 z-[2] bg-gradient-to-br from-sage/30 via-slate/35 to-clay/25 mix-blend-soft-light pointer-events-none" aria-hidden />
            <div className="absolute inset-0 z-[2] bg-slate/55 pointer-events-none" aria-hidden />
          </>
        }
      </div>
      <Container size="wide" className="relative z-10 py-20 md:py-32 lg:py-40">
        <div
          className={`${align === 'center' ? 'text-center mx-auto' : ''} max-w-4xl`}>
          
          {badge && <div className="mb-8">{badge}</div>}
          {eyebrow &&
          <Eyebrow light className="mb-6">
              {eyebrow}
            </Eyebrow>
          }
          <motion.h1
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 1,
              ease: 'easeOut',
              delay: 0.1
            }}
            className="font-serif tracking-tight leading-[0.95] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8.5rem] mb-6 md:mb-8 drop-shadow-[0_4px_28px_rgba(0,0,0,0.55)]">
            
            {title}
          </motion.h1>
          {subtitle &&
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              ease: 'easeOut',
              delay: 0.3
            }}
            className="text-lg sm:text-xl md:text-2xl text-offwhite/95 font-light max-w-2xl leading-relaxed mb-10 drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            
              {subtitle}
            </motion.p>
          }
          {actions &&
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              ease: 'easeOut',
              delay: 0.5
            }}
            className={`flex flex-col sm:flex-row gap-4 sm:gap-6 ${align === 'center' ? 'sm:justify-center' : ''}`}>
            
              {actions}
            </motion.div>
          }
        </div>
      </Container>
    </section>);

}

export function Hero({
  eyebrow,
  title,
  subtitle,
  image,
  badge,
  actions,
  variant = 'split',
  align = 'left',
  immersiveTint = false,
  immersiveRotatingImages,
  immersiveRotateIntervalMs = 5000
}: HeroProps) {
  if (variant === 'immersive') {
    const slides =
    immersiveRotatingImages && immersiveRotatingImages.length > 0 ?
    immersiveRotatingImages :
    [image];
    return (
      <ImmersiveHero
        slides={slides}
        rotateMs={immersiveRotateIntervalMs}
        immersiveTint={immersiveTint}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        badge={badge}
        actions={actions}
        align={align} />);


  }
  if (variant === 'centered') {
    return (
      <section className="relative w-full bg-offwhite pt-36 sm:pt-40 lg:pt-44 pb-16 md:pb-24">
        <Container size="default" className="text-center">
          {badge && <div className="mb-8 flex justify-center">{badge}</div>}
          {eyebrow &&
          <div className="mb-6 flex justify-center">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          }
          <motion.h1
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 1,
              ease: 'easeOut',
              delay: 0.1
            }}
            className="font-serif tracking-tight leading-[1.0] text-slate text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 md:mb-8 max-w-5xl mx-auto">
            
            {title}
          </motion.h1>
          {subtitle &&
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              ease: 'easeOut',
              delay: 0.3
            }}
            className="text-lg sm:text-xl md:text-2xl text-slate/70 font-light max-w-3xl mx-auto leading-relaxed mb-10">
            
              {subtitle}
            </motion.p>
          }
          {actions &&
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              ease: 'easeOut',
              delay: 0.5
            }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 md:mb-16">
            
              {actions}
            </motion.div>
          }

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1.2,
              ease: 'easeOut',
              delay: 0.4
            }}
            className="relative aspect-[16/9] rounded-2xl md:rounded-3xl overflow-hidden mt-10 md:mt-16 shadow-xl">
            
            <img src={image} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </Container>
      </section>);

  }
  // SPLIT (default)
  return (
    <section className="relative w-full bg-offwhite pt-32 sm:pt-36 lg:pt-40 pb-16 md:pb-20 lg:pb-24">
      <Container size="wide">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            {badge && <div className="mb-6">{badge}</div>}
            {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
            <motion.h1
              initial={{
                opacity: 0,
                y: 30
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 1,
                ease: 'easeOut',
                delay: 0.1
              }}
              className="font-serif tracking-tight leading-[1.0] text-slate text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] mt-5 mb-6">
              
              {title}
            </motion.h1>
            {subtitle &&
            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.9,
                ease: 'easeOut',
                delay: 0.3
              }}
              className="text-lg sm:text-xl text-slate/70 font-light max-w-xl leading-relaxed mb-8 md:mb-10">
              
                {subtitle}
              </motion.p>
            }
            {actions &&
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.9,
                ease: 'easeOut',
                delay: 0.5
              }}
              className="flex flex-col sm:flex-row gap-4">
              
                {actions}
              </motion.div>
            }
          </div>
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1.2,
              ease: 'easeOut',
              delay: 0.2
            }}
            className="lg:col-span-5 order-1 lg:order-2 relative">
            
            <div className="relative aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl">
              <img src={image} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-24 h-24 sm:w-32 sm:h-32 bg-sage/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-20 h-20 sm:w-28 sm:h-28 bg-clay/20 rounded-full blur-2xl -z-10" />
          </motion.div>
        </div>
      </Container>
    </section>);

}
/* -------------------------------------------------------------- */
/* BigStatGrid — uniform stat block grid (responsive)              */
/* -------------------------------------------------------------- */
export function BigStatGrid({
  stats,
  light = false






}: {stats: {value: string;label: string;}[];light?: boolean;}) {
  const numColor = light ? 'text-offwhite' : 'text-slate';
  const labelColor = light ? 'text-offwhite/60' : 'text-slate/55';
  const borderColor = light ? 'border-offwhite/15' : 'border-slate/10';
  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 border-y ${borderColor} divide-y sm:divide-y-0 sm:divide-x ${borderColor.replace('border', 'divide')}`}>
      
      {stats.map((s, i) =>
      <motion.div
        key={i}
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
          margin: '-50px'
        }}
        transition={{
          duration: 0.7,
          delay: i * 0.08,
          ease: 'easeOut'
        }}
        className={`flex flex-col gap-2 py-8 md:py-10 px-4 md:px-8 ${i % 2 === 1 ? `border-l ${borderColor}` : ''} sm:border-l-0`}>
        
          <span
          className={`font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none ${numColor}`}>
          
            {s.value}
          </span>
          <span
          className={`text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium ${labelColor}`}>
          
            {s.label}
          </span>
        </motion.div>
      )}
    </div>);

}
/* -------------------------------------------------------------- */
/* MarqueeStrip — full-width sliding word band                     */
/* -------------------------------------------------------------- */
export function MarqueeStrip({
  words,
  tone = 'dark'



}: {words: string[];tone?: 'dark' | 'light';}) {
  const bg =
  tone === 'dark' ?
  'bg-slate text-offwhite border-y border-offwhite/10' :
  'bg-offwhite text-slate/60 border-y border-slate/10';
  const dot = tone === 'dark' ? 'bg-sage-light' : 'bg-sage';
  const list = [...words, ...words]; // duplicate for seamless loop
  return (
    <div className={`${bg} overflow-hidden py-6 md:py-8`}>
      <div
        className="flex gap-10 md:gap-16 whitespace-nowrap font-serif text-2xl md:text-4xl lg:text-5xl"
        style={{
          animation: 'mi-marquee 40s linear infinite',
          width: 'max-content'
        }}>
        
        {list.map((w, i) =>
        <span key={i} className="flex items-center gap-10 md:gap-16">
            <span className={`italic ${tone === 'dark' ? 'text-offwhite/95' : ''}`}>{w}</span>
            <span className={`w-2 h-2 shrink-0 rounded-full ${dot}`} />
          </span>
        )}
      </div>
      <style>{`
        @keyframes mi-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>);

}
/* -------------------------------------------------------------- */
/* SectionTitle — heading paired with eyebrow, used inside Section */
/* -------------------------------------------------------------- */
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = ''







}: {eyebrow?: string;title: React.ReactNode;subtitle?: React.ReactNode;align?: 'left' | 'center';light?: boolean;className?: string;}) {
  const titleColor = light ? 'text-offwhite' : 'text-slate';
  const subtitleColor = light ? 'text-offwhite/70' : 'text-slate/65';
  const center = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-3xl ${center} mb-12 md:mb-16 ${className}`}>
      {eyebrow &&
      <div
        className={`mb-5 ${align === 'center' ? 'flex justify-center' : ''}`}>
        
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
        </div>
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
          margin: '-80px'
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut',
          delay: 0.1
        }}
        className={`font-serif tracking-tight leading-[1.05] text-3xl sm:text-4xl md:text-5xl lg:text-6xl ${titleColor} mb-5`}>
        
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
          margin: '-80px'
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut',
          delay: 0.2
        }}
        className={`text-base sm:text-lg md:text-xl ${subtitleColor} font-light leading-relaxed`}>
        
          {subtitle}
        </motion.p>
      }
    </div>);

}