import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Accordion } from '../components/ui/Accordion';
import { CheckCircle2Icon } from 'lucide-react';
import {
  Section,
  Container,
  Hero,
  SectionTitle,
  IMAGES } from
'../components/ui/design-system';
export function Method() {
  const faqs = [
  {
    title: 'Do I need any prior experience?',
    content:
    'No prior experience is necessary. The method is designed to meet you exactly where you are, whether you are a professional athlete or someone recovering from an injury.'
  },
  {
    title: 'What should I wear to a class?',
    content:
    'Wear loose, comfortable clothing that allows you to move freely. Layers are recommended as your body temperature may drop as you relax.'
  },
  {
    title: 'How is this different from Yoga or Pilates?',
    content:
    'Unlike Yoga or Pilates, which often focus on achieving specific postures or building core strength, our method focuses on the nervous system. We use movement as a tool to improve how the brain controls the body, emphasizing awareness and ease rather than effort.'
  },
  {
    title: 'Can it help with chronic pain?',
    content:
    'Yes. Many people find relief from chronic pain because the method helps identify and change habitual movement patterns that contribute to strain and discomfort.'
  }];

  return (
    <PageTransition>
      {/* 1. HERO */}
      <Hero
        variant="centered"
        eyebrow="The Method"
        title={
        <span>
            A revolutionary approach to <br />
            <em className="italic text-sage">human potential.</em>
          </span>
        }
        subtitle="We use gentle movement and directed attention to improve human functioning. It's not about stretching muscles—it's about rewiring the brain."
        image={IMAGES.heroLight} />
      

      {/* 2. HISTORY / NEUROPLASTICITY */}
      <Section tone="dark">
        <Container size="wide">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{
                opacity: 0,
                x: -30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true,
                margin: '-50px'
              }}
              transition={{
                duration: 1,
                ease: 'easeOut'
              }}
              className="lg:col-span-7 relative order-2 lg:order-1">
              
              <div className="absolute -top-10 -left-10 md:-top-20 md:-left-20 w-40 h-40 md:w-64 md:h-64 bg-sage/20 rounded-full blur-3xl" />
              <img
                src={IMAGES.texture}
                alt="Abstract movement"
                className="rounded-2xl shadow-2xl w-full h-[400px] md:h-[600px] lg:h-[800px] object-cover relative z-10" />
              
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: 30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true,
                margin: '-50px'
              }}
              transition={{
                duration: 1,
                ease: 'easeOut',
                delay: 0.2
              }}
              className="lg:col-span-5 space-y-12 md:space-y-16 order-1 lg:order-2">
              
              <div>
                <span className="block text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sage-light mb-4 md:mb-6 font-medium">
                  — Science
                </span>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 md:mb-6 leading-tight">
                  Harnessing{' '}
                  <em className="italic text-clay-light">Neuroplasticity</em>
                </h3>
                <p className="text-offwhite/70 font-light leading-relaxed text-lg md:text-xl">
                  For decades, science believed the adult brain was fixed. We
                  now know the brain is highly adaptable. The method uses slow,
                  mindful movement to communicate directly with the nervous
                  system, creating new neural pathways.
                </p>
              </div>

              <div>
                <span className="block text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sage-light mb-4 md:mb-6 font-medium">
                  — Practice
                </span>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 md:mb-6 leading-tight">
                  How It <em className="italic text-clay-light">Works</em>
                </h3>
                <p className="text-offwhite/70 font-light leading-relaxed text-lg md:text-xl mb-4 md:mb-6">
                  By reducing effort and slowing down, you decrease the "noise"
                  in your nervous system. This allows you to sense subtle
                  differences in how you move.
                </p>
                <p className="text-offwhite/70 font-light leading-relaxed text-lg md:text-xl">
                  As you become aware of habitual, inefficient patterns, your
                  brain naturally selects easier, more functional ways of
                  moving. It is an organic learning process, not a series of
                  exercises to memorize.
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 3. BENEFITS */}
      <Section tone="light">
        <Container size="wide">
          <SectionTitle
            eyebrow="Outcomes"
            title={
            <span>
                Benefits of the <em className="italic text-sage">practice.</em>
              </span>
            } />
          

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-20">
            {[
            'Relief from chronic tension and pain',
            'Improved posture and breathing',
            'Enhanced athletic and artistic performance',
            'Greater flexibility and coordination',
            'Reduced stress and anxiety',
            'Faster recovery from injuries'].
            map((benefit, i) =>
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
              className="p-8 md:p-10 bg-white rounded-2xl shadow-sm border border-slate/5 hover:shadow-xl transition-shadow duration-500 group">
              
                <CheckCircle2Icon
                className="text-sage mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500"
                size={32}
                strokeWidth={1.5} />
              
                <h4 className="text-xl md:text-2xl font-serif text-slate leading-tight">
                  {benefit}
                </h4>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 4. FAQ */}
      <Section tone="cream">
        <Container size="tight">
          <SectionTitle
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            align="center" />
          
          <div className="mt-12 md:mt-20 bg-white p-6 sm:p-8 md:p-12 rounded-2xl md:rounded-3xl shadow-xl">
            <Accordion items={faqs} />
          </div>
        </Container>
      </Section>
    </PageTransition>);

}