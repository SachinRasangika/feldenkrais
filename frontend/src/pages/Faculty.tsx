import React from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { faculty } from '../data/mockData';
import { GlobeIcon, ArrowRightIcon } from 'lucide-react';
import {
  Section,
  Container,
  Hero,
  SectionTitle,
  IMAGES } from
'../components/ui/design-system';
export function Faculty() {
  return (
    <PageTransition>
      {/* 1. HERO */}
      <Hero
        variant="centered"
        eyebrow="Our Educators"
        title={
        <span>
            The <em className="italic text-clay-light">masters</em> of movement.
          </span>
        }
        subtitle="A global team of dedicated practitioners, scientists, and educators committed to the art and science of somatic education."
        image={IMAGES.teacher} />
      

      {/* 2. FACULTY GRID */}
      <Section tone="light">
        <Container size="wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
            {faculty.map((member, i) =>
            <motion.div
              key={member.id}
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
              className="group">
              
                <div className="relative h-[350px] md:h-[400px] lg:h-[500px] mb-6 md:mb-8 overflow-hidden rounded-xl md:rounded-2xl bg-slate/5">
                  <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-slate/90 via-slate/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                    <p className="text-offwhite font-light text-base md:text-lg leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-slate mb-2 group-hover:text-sage transition-colors">
                  {member.name}
                </h3>
                <p className="text-sage text-base md:text-lg font-medium mb-3 md:mb-4">
                  {member.credentials}
                </p>

                <div className="flex items-center gap-2 md:gap-3 text-slate/50 text-xs md:text-sm uppercase tracking-widest font-medium">
                  <GlobeIcon size={14} className="md:w-4 md:h-4" />
                  <span>{member.languages.join(' • ')}</span>
                </div>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 3. JOIN FACULTY CTA */}
      <Section tone="cream">
        <Container size="tight">
          <div className="bg-clay/10 rounded-2xl md:rounded-3xl p-10 sm:p-16 md:p-24 text-center">
            <SectionTitle
              eyebrow="Join the team"
              title={
              <span>
                  Interested in <em className="italic text-clay">Teaching?</em>
                </span>
              }
              align="center"
              className="mb-8 md:mb-12" />
            
            <p className="text-lg md:text-xl text-slate/70 font-light mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
              We are always looking for experienced practitioners to join our
              global network of educators. If you have completed a certified
              training program and have at least 5 years of clinical experience,
              we'd love to hear from you.
            </p>
            <button className="inline-flex items-center text-lg md:text-xl font-medium text-sage hover:text-slate transition-colors pb-2 border-b-2 border-sage hover:border-slate">
              Contact Academic Director{' '}
              <ArrowRightIcon
                className="ml-2 md:ml-3"
                size={20}
                className="md:w-6 md:h-6" />
              
            </button>
          </div>
        </Container>
      </Section>
    </PageTransition>);

}