import React from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import {
  PlayIcon,
  CalendarIcon,
  VideoIcon,
  CheckCircle2Icon } from
'lucide-react';
import {
  Section,
  Container,
  Hero,
  SectionTitle,
  PillBadge,
  IMAGES } from
'../components/ui/design-system';
export function Classes() {
  return (
    <PageTransition>
      {/* 1. HERO */}
      <Hero
        variant="immersive"
        image={IMAGES.classes}
        eyebrow="Online Platform"
        title={
        <span>
            Practice <em className="italic text-sage-light">anywhere.</em>
          </span>
        }
        subtitle="Join our global community for weekly live classes and access to our extensive on-demand library."
        actions={
        <Link to="/login">
            <Button
            size="lg"
            className="w-full sm:w-auto text-base md:text-lg px-8 md:px-12 py-4 md:py-6 bg-sage text-offwhite hover:bg-sage-light shadow-2xl">
            
              Start 7-Day Free Trial
            </Button>
          </Link>
        } />
      

      {/* 2. WEEKLY SCHEDULE */}
      <Section tone="light">
        <Container size="wide">
          <SectionTitle
            eyebrow="Live"
            title={
            <span>
                Weekly <em className="italic text-clay">Schedule.</em>
              </span>
            } />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-20">
            {[
            {
              day: 'Monday',
              time: '10:00 AM EST',
              title: 'Foundations of Movement',
              instructor: 'Dr. Sarah Linden'
            },
            {
              day: 'Wednesday',
              time: '2:00 PM EST',
              title: 'Spinal Mobility',
              instructor: 'Marcus Wei'
            },
            {
              day: 'Friday',
              time: '9:00 AM EST',
              title: 'Athletic Refinement',
              instructor: 'Elena Rostova'
            },
            {
              day: 'Sunday',
              time: '11:00 AM EST',
              title: 'Deep Relaxation',
              instructor: 'Dr. Sarah Linden'
            }].
            map((cls, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 30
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
                duration: 0.8,
                delay: i * 0.1,
                ease: 'easeOut'
              }}
              className="bg-white p-8 md:p-10 rounded-2xl md:rounded-3xl border border-slate/10 hover:shadow-xl transition-shadow duration-500">
              
                <div className="text-sage font-medium uppercase tracking-widest text-xs md:text-sm mb-4 md:mb-6 flex items-center gap-2">
                  <CalendarIcon size={16} className="md:w-4 md:h-4" />
                  {cls.day}
                </div>
                <div className="text-2xl md:text-3xl font-serif text-slate mb-2">
                  {cls.time}
                </div>
                <div className="text-lg md:text-xl text-slate/80 font-medium mb-4 md:mb-6">
                  {cls.title}
                </div>
                <div className="text-slate/50 font-light text-xs md:text-sm uppercase tracking-wider">
                  With {cls.instructor}
                </div>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 3. VIDEO LIBRARY */}
      <Section tone="cream">
        <Container size="wide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6">
            <SectionTitle
              eyebrow="On-Demand"
              title={
              <span>
                  The <em className="italic text-sage">Library.</em>
                </span>
              }
              className="mb-0" />
            
            <div className="flex items-center gap-2 md:gap-3 text-slate/60 bg-slate/5 px-4 md:px-6 py-2 md:py-3 rounded-full font-medium text-sm md:text-base">
              <VideoIcon size={18} className="text-sage md:w-5 md:h-5" />
              <span>200+ lessons available</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
            {
              img: IMAGES.lessonPelvis,
              title: 'Freeing the Neck & Shoulders',
              duration: '45 min'
            },
            {
              img: IMAGES.lessonBreath,
              title: 'Effortless Breathing',
              duration: '30 min'
            },
            {
              img: IMAGES.lessonWalking,
              title: 'Dynamic Balance',
              duration: '50 min'
            }].
            map((vid, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 30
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
                duration: 0.8,
                delay: i * 0.1,
                ease: 'easeOut'
              }}
              className="group cursor-pointer">
              
                <div className="relative aspect-video mb-4 md:mb-6 overflow-hidden rounded-xl md:rounded-2xl bg-slate/5">
                  <img
                  src={vid.img}
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                
                  <div className="absolute inset-0 bg-slate/20 group-hover:bg-slate/10 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 flex items-center justify-center text-slate shadow-2xl transform group-hover:scale-110 transition-transform duration-500">
                      <PlayIcon
                      size={24}
                      className="ml-1 md:ml-2 md:w-8 md:h-8" />
                    
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-slate/80 text-offwhite text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 md:py-1.5 rounded-md backdrop-blur-sm">
                    {vid.duration}
                  </div>
                </div>
                <h4 className="text-xl md:text-2xl font-serif text-slate group-hover:text-sage transition-colors leading-tight">
                  {vid.title}
                </h4>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 4. PRICING */}
      <Section tone="light">
        <Container size="wide">
          <div className="bg-offwhite rounded-2xl md:rounded-3xl p-8 sm:p-12 md:p-24 border border-slate/10">
            <SectionTitle
              eyebrow="Membership"
              title="Simple Pricing"
              align="center" />
            
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto mt-12 md:mt-20">
              {/* Monthly */}
              <div className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl border border-slate/10 shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col">
                <h4 className="text-2xl md:text-3xl font-serif text-slate mb-2">
                  Monthly
                </h4>
                <div className="text-4xl md:text-5xl font-serif text-sage mb-6 md:mb-8">
                  $45
                  <span className="text-lg md:text-xl text-slate/50 font-light">
                    /mo
                  </span>
                </div>
                <ul className="space-y-4 md:space-y-6 mb-8 md:mb-12 flex-grow">
                  {[
                  'Access to all live classes',
                  'Full on-demand library',
                  'Community forum access',
                  'Cancel anytime'].
                  map((f, i) =>
                  <li
                    key={i}
                    className="flex items-center gap-3 md:gap-4 text-slate/80 text-base md:text-lg">
                    
                      <CheckCircle2Icon
                      size={20}
                      className="text-sage shrink-0 md:w-6 md:h-6" />
                    
                      {f}
                    </li>
                  )}
                </ul>
                <Link to="/login">
                  <Button
                    variant="outline"
                    className="w-full text-base md:text-lg py-4 md:py-6">
                    
                    Start Free Trial
                  </Button>
                </Link>
              </div>

              {/* Annual */}
              <div className="bg-slate text-offwhite p-8 md:p-12 rounded-2xl md:rounded-3xl shadow-2xl relative flex flex-col transform lg:-translate-y-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <PillBadge tone="sage">Most Popular</PillBadge>
                </div>
                <h4 className="text-2xl md:text-3xl font-serif mb-2 mt-4 md:mt-0">
                  Annual
                </h4>
                <div className="text-4xl md:text-5xl font-serif text-sage-light mb-6 md:mb-8">
                  $390
                  <span className="text-lg md:text-xl text-offwhite/50 font-light">
                    /yr
                  </span>
                </div>
                <ul className="space-y-4 md:space-y-6 mb-8 md:mb-12 flex-grow">
                  {[
                  'Everything in Monthly',
                  'Two months free',
                  '1x Private 30min consultation',
                  'Downloadable offline videos'].
                  map((f, i) =>
                  <li
                    key={i}
                    className="flex items-center gap-3 md:gap-4 text-offwhite/90 text-base md:text-lg">
                    
                      <CheckCircle2Icon
                      size={20}
                      className="text-sage-light shrink-0 md:w-6 md:h-6" />
                    
                      {f}
                    </li>
                  )}
                </ul>
                <Link to="/login">
                  <Button className="w-full text-base md:text-lg py-4 md:py-6 bg-sage text-offwhite hover:bg-sage-light">
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>);

}