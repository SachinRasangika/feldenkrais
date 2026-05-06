import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { EventCard } from '../components/shared/EventCard';
import { seminars } from '../data/mockData';
import {
  Section,
  Container,
  Hero,
  IMAGES } from
'../components/ui/design-system';
export function Seminars() {
  const [filter, setFilter] = useState<'All' | 'Public' | 'Postgraduate'>('All');
  const filteredSeminars = seminars.filter((s) =>
  filter === 'All' ? true : s.type === filter
  );
  return (
    <PageTransition>
      {/* 1. HERO */}
      <Hero
        variant="centered"
        eyebrow="Immersive Learning"
        title={
        <span>
            Weekend <em className="italic text-clay">Seminars.</em>
          </span>
        }
        subtitle="Deep dive into specific topics with intensive weekend workshops. Available for both the public and certified practitioners."
        image={IMAGES.seminar} />
      

      {/* 2. CATALOG */}
      <Section tone="light">
        <Container size="wide">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 md:mb-24">
            {['All', 'Public', 'Postgraduate'].map((f) =>
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-full text-xs md:text-sm uppercase tracking-widest font-medium transition-all duration-300 ${filter === f ? 'bg-slate text-offwhite shadow-lg scale-105' : 'bg-white text-slate/60 hover:bg-slate/5 border border-slate/10'}`}>
              
                {f}
              </button>
            )}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {filteredSeminars.map((seminar, i) =>
            <motion.div
              key={seminar.id}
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
              }}>
              
                <EventCard event={seminar} />
              </motion.div>
            )}
          </div>

          {filteredSeminars.length === 0 &&
          <div className="text-center py-24 md:py-32 text-slate/50 text-lg md:text-xl font-light">
              No seminars found for this category.
            </div>
          }
        </Container>
      </Section>
    </PageTransition>);

}