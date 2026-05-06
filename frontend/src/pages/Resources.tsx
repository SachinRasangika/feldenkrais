import React from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { articles } from '../data/mockData';
import { ArrowRightIcon, HeadphonesIcon, BookOpenIcon } from 'lucide-react';
import {
  Section,
  Container,
  Hero,
  SectionTitle,
  IMAGES } from
'../components/ui/design-system';
export function Resources() {
  const featuredArticle = articles[0];
  const regularArticles = articles.slice(1);
  return (
    <PageTransition>
      {/* 1. HERO */}
      <Hero
        variant="split"
        eyebrow="Library"
        title={
        <span>
            Read. <em className="italic text-clay">Listen.</em> Learn.
          </span>
        }
        subtitle="Articles, audio guides, and research on somatic education, neuroplasticity, and mindful movement."
        image={IMAGES.reading} />
      

      {/* 2. FEATURED ARTICLE */}
      <Section tone="light">
        <Container size="wide">
          <motion.div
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
              ease: 'easeOut'
            }}
            className="mb-24 md:mb-40 group cursor-pointer">
            
            <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" />
                
                <div className="absolute top-6 left-6 md:top-8 md:left-8 bg-white/90 text-slate text-[10px] md:text-xs font-bold px-3 py-1.5 md:px-4 md:py-2 rounded-full uppercase tracking-widest backdrop-blur-sm">
                  Featured
                </div>
              </div>
              <div>
                <div className="text-sage font-medium uppercase tracking-widest text-xs md:text-sm mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                  <BookOpenIcon size={16} className="md:w-[18px] md:h-[18px]" />
                  {featuredArticle.category}
                  <span className="text-slate/30">•</span>
                  <span className="text-slate/50">
                    {featuredArticle.readTime}
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate mb-6 md:mb-8 leading-tight group-hover:text-sage transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-lg md:text-xl text-slate/70 font-light leading-relaxed mb-8 md:mb-10">
                  {featuredArticle.excerpt}
                </p>
                <div className="inline-flex items-center text-base md:text-lg font-medium text-slate pb-2 border-b-2 border-slate group-hover:border-sage group-hover:text-sage transition-colors">
                  Read Article{' '}
                  <ArrowRightIcon
                    className="ml-2 md:ml-3"
                    size={18}
                    className="md:w-5 md:h-5" />
                  
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. ARTICLE GRID */}
          <SectionTitle eyebrow="Latest" title="Recent Articles" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-20 mt-12 md:mt-20">
            {regularArticles.map((article, i) =>
            <motion.div
              key={article.id}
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
              
                <div className="relative h-64 md:h-80 mb-6 md:mb-8 overflow-hidden rounded-xl md:rounded-2xl">
                  <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" />
                
                </div>
                <div className="text-sage font-medium uppercase tracking-widest text-[10px] md:text-xs mb-3 md:mb-4 flex items-center gap-2">
                  {article.category}
                  <span className="text-slate/30">•</span>
                  <span className="text-slate/50">{article.readTime}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-slate mb-3 md:mb-4 group-hover:text-sage transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-slate/70 font-light text-base md:text-lg leading-relaxed">
                  {article.excerpt}
                </p>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 4. AUDIO LEAD MAGNET */}
      <Section tone="dark" className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-sage/10 rounded-l-full blur-3xl" />
        <Container size="wide" className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <span className="block text-[11px] sm:text-xs uppercase tracking-[0.3em] text-sage-light mb-6 md:mb-8 font-medium">
                — Free Audio Guide
              </span>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 md:mb-8 leading-tight">
                15 Minutes to{' '}
                <em className="italic text-clay-light">Release Tension.</em>
              </h3>
              <p className="text-lg md:text-xl text-offwhite/80 font-light mb-8 md:mb-12 leading-relaxed">
                Download our most popular guided audio lesson. Perfect for the
                end of a long workday or before sleep.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 md:gap-4"
                onSubmit={(e) => e.preventDefault()}>
                
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 md:px-8 py-4 md:py-5 rounded-full bg-offwhite/10 border border-offwhite/20 text-offwhite placeholder-offwhite/50 focus:outline-none focus:border-sage-light flex-grow text-base md:text-lg"
                  required />
                
                <Button
                  size="lg"
                  className="text-base md:text-lg px-8 md:px-10 py-4 md:py-5 bg-sage text-offwhite hover:bg-sage-light shrink-0">
                  
                  Get the Audio
                </Button>
              </form>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-offwhite/5 border border-offwhite/10 flex items-center justify-center relative">
                <div
                  className="absolute inset-0 border border-sage-light/30 rounded-full animate-ping opacity-20"
                  style={{
                    animationDuration: '3s'
                  }} />
                
                <HeadphonesIcon
                  size={64}
                  className="text-sage-light md:w-20 md:h-20"
                  strokeWidth={1} />
                
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>);

}