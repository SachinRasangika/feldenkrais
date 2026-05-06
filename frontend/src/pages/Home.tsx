import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  BrainIcon,
  ActivityIcon,
  HeartIcon,
  SparklesIcon } from
'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { Accordion } from '../components/ui/Accordion';
import {
  Section,
  Container,
  Hero,
  SectionTitle,
  BigStatGrid,
  MarqueeStrip,
  PillBadge,
  IMAGES } from
'../components/ui/design-system';

const HOW_IT_WORKS_STEPS = [
{
  num: '01',
  title: 'Profile',
  desc: 'Take the 60-second movement profile to identify your starting point.'
},
{
  num: '02',
  title: 'Path',
  desc: 'Receive a personalized recommendation matched to your body and goals.'
},
{
  num: '03',
  title: 'Practice',
  desc: 'Follow guided lessons with video, audio, and downloadable notes.'
},
{
  num: '04',
  title: 'Progress',
  desc: 'Track your gains, unlock new modules, and earn certificates.'
}] as const;

/** Full-bleed homepage hero — four backgrounds, crossfades every 5s in `Hero` immersive. */
const HOME_HERO_SLIDES = [
IMAGES.heroHome,
IMAGES.heroFlow,
IMAGES.heroStillness,
IMAGES.heroLight
];

export function Home() {
  return (
    <PageTransition>
      {/* 1. HERO — immersive (full-bleed), same pattern as former Training hero */}
      <Hero
        variant="immersive"
        immersiveTint
        image={IMAGES.heroHome}
        immersiveRotatingImages={HOME_HERO_SLIDES}
        immersiveRotateIntervalMs={5000}
        badge={
        <PillBadge tone="light" dot>
            Movement for everyone
          </PillBadge>
        }
        eyebrow="Somatic Education"
        title={
        <span>
            Move <em className="italic text-sage-light pr-2">better.</em>
            <br />
            Live <em className="italic text-clay-light pr-2">fully.</em>
          </span>
        }
        subtitle="A personalized approach to understanding human movement, learning, and potential."
        actions={
        <>
            <Link to="/profile">
              <Button
              size="lg"
              className="w-full sm:w-auto text-base px-8 py-4 shadow-xl bg-sage text-offwhite hover:bg-sage-light">
              
                <SparklesIcon size={18} className="mr-2" />
                Find Your Starting Point
              </Button>
            </Link>
            <Link to="/training">
              <Button
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-base px-8 py-4 border border-offwhite/30 text-offwhite hover:bg-offwhite/10 hover:text-offwhite">
              
                Explore the 4-year training →
              </Button>
            </Link>
          </>
        } />
      

      {/* 2. MARQUEE */}
      <MarqueeStrip
        tone="dark"
        words={[
        'CALM',
        'STRENGTH',
        'AWARENESS',
        'EASE',
        'PRESENCE',
        'POWER',
        'GRACE']
        } />
      

      {/* 3. BIG STATS */}
      <Section tone="light" spacing="tight" className="border-b border-slate/5">
        <Container size="wide">
          <BigStatGrid
            stats={[
            {
              value: '12K+',
              label: 'Students Worldwide'
            },
            {
              value: '40',
              label: 'Years of Practice'
            },
            {
              value: '60s',
              label: 'To Find Your Path'
            },
            {
              value: '4.9',
              label: 'Average Rating'
            }]
            } />
          
        </Container>
      </Section>

      {/* 4. THE METHOD */}
      <Section tone="light">
        <Container size="wide">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <SectionTitle
                eyebrow="The Method"
                title={
                <span>
                    Rewire your <br />
                    <em className="italic text-sage">nervous system.</em>
                  </span>
                }
                subtitle="We don't just stretch muscles. We train the brain to find easier, more efficient ways to move through life." />
              
              <Link to="/method">
                <Button variant="outline" className="border-slate/20">
                  Read the full methodology
                </Button>
              </Link>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 md:gap-8">
              {[
              {
                icon: BrainIcon,
                title: 'Awareness',
                desc: 'Develop a deep internal sense of how you move, discovering blind spots in your self-image.',
                color: 'bg-sage/10 text-sage'
              },
              {
                icon: ActivityIcon,
                title: 'Flexibility',
                desc: 'Not just physical stretching, but neurological flexibility—finding new ways to solve movement problems.',
                color: 'bg-clay/10 text-clay'
              },
              {
                icon: HeartIcon,
                title: 'Connection',
                desc: 'Bridge the gap between intention and action, reducing unnecessary effort and strain.',
                color: 'bg-slate/5 text-slate'
              }].
              map((item, i) =>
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
                className={`p-8 md:p-10 rounded-2xl ${i === 2 ? 'sm:col-span-2' : ''} bg-white border border-slate/5 shadow-sm hover:shadow-xl transition-shadow duration-500`}>
                
                  <div
                  className={`w-14 h-14 rounded-full ${item.color} flex items-center justify-center mb-6`}>
                  
                    <item.icon size={28} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif mb-3 text-slate">
                    {item.title}
                  </h3>
                  <p className="text-slate/70 font-light leading-relaxed text-base md:text-lg">
                    {item.desc}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. HOW IT WORKS */}
      <Section tone="dark" className="relative">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-sage/5 rounded-l-full blur-3xl" />
        <Container size="wide" className="relative z-10">
          <SectionTitle
            light
            eyebrow="How it works"
            title={
            <span>
                Your journey to <br />
                <em className="italic text-sage-light">effortless movement.</em>
              </span>
            } />
          

          <>
            {/* Mobile: vertical spine */}
            <div className="lg:hidden mt-16 md:mt-24 relative ml-5 border-l border-offwhite/25 pl-9 space-y-14">
              {HOW_IT_WORKS_STEPS.map((step, i) =>
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  x: -12
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true,
                  margin: '-40px'
                }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: 'easeOut'
                }}
                className="relative">
                
                <span className="absolute left-0 top-1 w-9 h-9 -translate-x-1/2 rounded-full border-2 border-offwhite/35 bg-slate text-[11px] font-semibold tracking-widest text-offwhite flex items-center justify-center ring-[6px] ring-slate">
                  {step.num}
                </span>
                <h3 className="text-2xl font-serif mb-2 text-offwhite">
                  {step.title}
                </h3>
                <p className="text-offwhite/75 font-light leading-relaxed text-base">
                  {step.desc}
                </p>
              </motion.div>
              )}
            </div>

            {/* Desktop: horizontal connector through step markers */}
            <div className="hidden lg:block mt-20 md:mt-28 relative">
              <div className="absolute left-[12.5%] right-[12.5%] top-[22px] h-px bg-gradient-to-r from-transparent via-offwhite/35 to-transparent pointer-events-none z-0" aria-hidden />
              <div className="grid grid-cols-4 gap-6 xl:gap-10 relative z-10">
                {HOW_IT_WORKS_STEPS.map((step, i) =>
                <motion.div
                  key={i}
                  initial={{
                    opacity: 0,
                    y: 24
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
                    duration: 0.75,
                    delay: i * 0.1,
                    ease: 'easeOut'
                  }}
                  className="flex flex-col items-center text-center group">
                  
                  <span className="relative z-10 mb-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-offwhite/40 bg-slate text-[11px] font-semibold tracking-widest text-offwhite ring-[8px] ring-slate transition-[border-color] duration-300 group-hover:border-sage-light">
                    {step.num}
                  </span>
                  <h3 className="text-2xl xl:text-3xl font-serif mb-3 text-offwhite">
                    {step.title}
                  </h3>
                  <p className="text-offwhite/75 font-light leading-relaxed text-base xl:text-lg max-w-[280px] xl:max-w-none mx-auto">
                    {step.desc}
                  </p>
                </motion.div>
                )}
              </div>
            </div>
          </>
        </Container>
      </Section>

      {/* 6. THREE WAYS TO PRACTICE */}
      <Section tone="light">
        <Container size="wide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6">
            <SectionTitle
              eyebrow="Your Path"
              title={
              <span>
                  Three ways to <em className="italic text-clay">practice.</em>
                </span>
              }
              className="mb-0" />
            
            <Link
              to="/profile"
              className="inline-flex items-center text-base md:text-lg font-medium text-sage hover:text-slate transition-colors pb-2 md:pb-4">
              
              Find my path <ArrowRightIcon className="ml-2" size={18} />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {[
            {
              tag: '4-YEAR PROGRAM',
              title: 'Professional Training',
              meta: 'In person & online',
              path: '/training',
              img: IMAGES.training,
              desc: 'Become a certified practitioner through our comprehensive program.'
            },
            {
              tag: 'WEEKEND',
              title: 'Public Seminars',
              meta: 'In person intensive',
              path: '/seminars',
              img: IMAGES.seminar,
              desc: 'Deep dive into specific topics with intensive weekend workshops.'
            },
            {
              tag: 'ONGOING',
              title: 'Weekly Classes',
              meta: 'Online platform',
              path: '/classes',
              img: IMAGES.classes,
              desc: 'Join a global community for weekly guided lessons and series.'
            }].
            map((prog, i) =>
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
              className="group cursor-pointer flex flex-col">
              
                <Link to={prog.path} className="flex-grow flex flex-col">
                  <div className="relative h-[300px] md:h-[400px] lg:h-[500px] mb-6 md:mb-8 overflow-hidden rounded-xl md:rounded-2xl">
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
                      <PillBadge tone="light">{prog.tag}</PillBadge>
                    </div>
                    <div className="absolute inset-0 bg-slate/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
                    <img
                    src={prog.img}
                    alt={prog.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" />
                  
                  </div>
                  <div className="flex justify-between items-start mb-3 md:mb-4">
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-slate group-hover:text-sage transition-colors leading-tight">
                      {prog.title}
                    </h3>
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-slate/20 flex items-center justify-center group-hover:bg-sage group-hover:text-offwhite group-hover:border-sage transition-all shrink-0 ml-4">
                      <ArrowRightIcon size={18} />
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-slate/50 uppercase tracking-widest mb-3 md:mb-4 font-medium">
                    {prog.meta}
                  </p>
                  <p className="text-slate/70 font-light text-base md:text-lg">
                    {prog.desc}
                  </p>
                </Link>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 7. FACULTY QUOTE */}
      <Section tone="warm">
        <Container size="wide">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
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
              }}>
              
              <span className="block text-[11px] sm:text-xs uppercase tracking-[0.3em] text-offwhite/70 mb-8 md:mb-12 font-medium">
                — Faculty Spotlight
              </span>
              <blockquote className="text-3xl md:text-5xl lg:text-6xl font-serif italic leading-[1.2] mb-8 md:mb-12">
                "Movement is not what we do — it is who we are. When you change
                how you move, you change how you live."
              </blockquote>
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-12 md:w-16 h-[1px] bg-offwhite/30" />
                <div>
                  <div className="font-serif text-xl md:text-2xl mb-1">
                    Dr. Sarah Linden
                  </div>
                  <div className="text-offwhite/70 font-light uppercase tracking-widest text-xs md:text-sm">
                    Founding Faculty
                  </div>
                </div>
              </div>
              <Link to="/faculty">
                <Button
                  variant="outline"
                  className="mt-10 md:mt-16 border-offwhite/30 text-offwhite hover:bg-offwhite hover:text-clay">
                  
                  Meet our global faculty
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true,
                margin: '-50px'
              }}
              transition={{
                duration: 1,
                ease: 'easeOut'
              }}
              className="relative mt-8 lg:mt-0">
              
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img
                  src={IMAGES.practitioner}
                  alt="Dr. Sarah Linden"
                  className="w-full h-full object-cover" />
                
              </div>
              <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 w-32 h-32 md:w-40 md:h-40 bg-sage rounded-full mix-blend-multiply blur-2xl opacity-70 z-0" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 8. FAQ & FINAL CTA */}
      <Section tone="light">
        <Container size="wide">
          <div className="grid lg:grid-cols-12 gap-16 md:gap-20">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Questions"
                title={
                <span>
                    Common <em className="italic text-sage">inquiries.</em>
                  </span>
                } />
              
              <div className="mt-8 md:mt-12">
                <Accordion
                  items={[
                  {
                    title: 'Do I need any movement experience to start?',
                    content:
                    'Not at all. Our lessons are designed for all levels of experience. Because the focus is on awareness rather than physical exertion, anyone can benefit regardless of their current fitness level.'
                  },
                  {
                    title: 'How is this different from yoga or pilates?',
                    content:
                    'While yoga and pilates often focus on stretching, strengthening, and holding postures, our method focuses on the nervous system. We use slow, gentle movements to help your brain discover more efficient, comfortable ways to organize your body.'
                  },
                  {
                    title:
                    'Can I do this if I have an injury or chronic pain?',
                    content:
                    'Yes. In fact, many people discover our method while seeking relief from chronic pain. The movements are extremely gentle and you are always encouraged to stay well within your range of comfort.'
                  },
                  {
                    title: "What's included in a subscription?",
                    content:
                    'A subscription grants you full access to our entire library of guided audio and video lessons, structured programs, downloadable notes, and progress tracking tools within the student platform.'
                  }]
                  } />
                
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-slate rounded-2xl md:rounded-3xl p-8 md:p-16 lg:p-20 text-center text-offwhite h-full flex flex-col justify-center items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=1000')] opacity-10 bg-cover bg-center mix-blend-overlay" />

                <div className="relative z-10 w-full">
                  <span className="block text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sage-light mb-6 md:mb-8 font-medium">
                    — Begin
                  </span>
                  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif mb-6 md:mb-8 leading-tight">
                    Your starting point is closer than you think.
                  </h2>
                  <p className="text-lg md:text-xl text-offwhite/80 font-light mb-8 md:mb-12 max-w-lg mx-auto">
                    Take the 60-second movement profile and we'll meet you
                    exactly where you are.
                  </p>
                  <Link to="/profile" className="block w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto text-base md:text-lg px-8 md:px-12 py-4 md:py-6 bg-sage text-offwhite hover:bg-sage-light shadow-2xl">
                      
                      Find Your Starting Point
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>);

}