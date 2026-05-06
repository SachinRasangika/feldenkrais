import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { programs, modules, lessons } from '../data/lessons';
import {
  PlayIcon,
  CheckCircle2Icon,
  ClockIcon,
  ArrowRightIcon,
  AwardIcon,
  XIcon,
  LockIcon,
  UserIcon,
  BookOpenIcon } from
'lucide-react';
export function MyPrograms() {
  const { user, isSubscribed, subscribeProgram, isProgramComplete } = useAuth();
  const [checkout, setCheckout] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  if (!user) return null;
  const subscribed = programs.filter((p) => isSubscribed(p.id));
  const available = programs.filter((p) => !isSubscribed(p.id));
  const programProgress = (programId: string) => {
    const programModules = modules.filter((m) => m.programId === programId);
    const programLessons = lessons.filter((l) =>
    programModules.some((m) => m.id === l.moduleId)
    );
    if (programLessons.length === 0)
    return {
      done: 0,
      total: 0,
      percent: 0
    };
    const done = programLessons.filter((l) =>
    user.progress.lessons.find((p) => p.lessonId === l.id)
    ).length;
    return {
      done,
      total: programLessons.length,
      percent: Math.round(done / programLessons.length * 100)
    };
  };
  const handleCheckout = async () => {
    if (!checkout) return;
    setPaying(true);
    await new Promise((r) => setTimeout(r, 900));
    subscribeProgram(checkout);
    setPaying(false);
    setCheckout(null);
  };
  const checkoutProgram = checkout ?
  programs.find((p) => p.id === checkout) :
  null;
  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <p className="text-xs text-slate/50 uppercase tracking-widest mb-1">
          Your library
        </p>
        <h1 className="text-2xl md:text-3xl font-serif text-slate">
          My programs
        </h1>
      </div>

      {/* Subscribed */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-medium text-slate text-sm">Active programs</h2>
          <span className="text-xs text-slate/55">
            {subscribed.length} enrolled
          </span>
        </div>

        {subscribed.length === 0 ?
        <div className="bg-white border border-slate/10 rounded-xl p-12 text-center">
            <BookOpenIcon size={32} className="mx-auto text-slate/30 mb-3" />
            <p className="text-sm text-slate/65 mb-1">
              You're not enrolled in any programs yet.
            </p>
            <p className="text-xs text-slate/45">
              Browse our catalog below to get started.
            </p>
          </div> :

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {subscribed.map((p, i) => {
            const prog = programProgress(p.id);
            const complete = isProgramComplete(p.id) || prog.percent === 100;
            return (
              <motion.div
                key={p.id}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.05
                }}
                className="bg-white border border-slate/10 rounded-xl overflow-hidden group hover:border-slate/20 transition-colors">
                
                  <Link to={`/app/programs/${p.id}`}>
                    <div className="relative h-40 overflow-hidden">
                      <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                    
                      {complete &&
                    <div className="absolute top-3 right-3 bg-sage text-offwhite text-xs px-2 py-1 rounded-full flex items-center gap-1">
                          <CheckCircle2Icon size={12} /> Complete
                        </div>
                    }
                    </div>
                  </Link>
                  <div className="p-5">
                    <Link to={`/app/programs/${p.id}`}>
                      <h3 className="font-serif text-lg text-slate mb-1 group-hover:text-sage transition-colors">
                        {p.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate/55 mb-4">{p.tagline}</p>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-slate/60 mb-1.5">
                        <span>
                          {prog.done} of {prog.total} lessons
                        </span>
                        <span className="font-medium text-slate">
                          {prog.percent}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate/5 rounded-full overflow-hidden">
                        <motion.div
                        initial={{
                          width: 0
                        }}
                        animate={{
                          width: `${prog.percent}%`
                        }}
                        transition={{
                          duration: 0.8,
                          ease: 'easeOut'
                        }}
                        className="h-full bg-sage rounded-full" />
                      
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                      to={`/app/programs/${p.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-slate text-offwhite px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate/90 transition-colors">
                      
                        <PlayIcon size={11} /> Continue
                      </Link>
                      {complete &&
                    <Link
                      to={`/app/certificate/${p.id}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-clay/30 text-clay hover:bg-clay/5 transition-colors">
                      
                          <AwardIcon size={11} /> Certificate
                        </Link>
                    }
                    </div>
                  </div>
                </motion.div>);

          })}
          </div>
        }
      </section>

      {/* Available */}
      {available.length > 0 &&
      <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-medium text-slate text-sm">Discover more</h2>
            <span className="text-xs text-slate/55">
              {available.length} available
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {available.map((p, i) =>
          <motion.div
            key={p.id}
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.4,
              delay: i * 0.05
            }}
            className="bg-white border border-slate/10 rounded-xl overflow-hidden group flex flex-col">
            
                <div className="relative h-44 overflow-hidden">
                  <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs px-2 py-1 rounded-full text-slate capitalize">
                    {p.level}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-lg text-slate mb-1">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate/55 mb-3">{p.tagline}</p>

                  <div className="flex items-center gap-3 text-xs text-slate/60 mb-4">
                    <span className="flex items-center gap-1">
                      <ClockIcon size={11} /> {p.totalWeeks}w
                    </span>
                    <span className="text-slate/30">·</span>
                    <span className="flex items-center gap-1">
                      <UserIcon size={11} /> {p.instructor}
                    </span>
                  </div>

                  <div className="mt-auto flex items-end justify-between pt-3 border-t border-slate/5">
                    <div>
                      <div className="text-lg font-serif text-slate">
                        ${p.price}
                      </div>
                      {p.monthly &&
                  <div className="text-[10px] text-slate/50">
                          or ${p.monthly}/mo
                        </div>
                  }
                    </div>
                    <button
                  onClick={() => setCheckout(p.id)}
                  className="bg-slate text-offwhite px-4 py-2 rounded-lg text-xs font-medium hover:bg-slate/90 transition-colors">
                  
                      Subscribe
                    </button>
                  </div>
                </div>
              </motion.div>
          )}
          </div>
        </section>
      }

      {/* Checkout modal */}
      {checkoutProgram &&
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div
          className="absolute inset-0 bg-slate/60 backdrop-blur-sm"
          onClick={() => !paying && setCheckout(null)} />
        
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 10
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          className="relative bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden z-10">
          
            <div className="p-6 border-b border-slate/10 flex items-start justify-between">
              <div>
                <p className="text-xs text-slate/50 uppercase tracking-widest mb-1">
                  Enroll in
                </p>
                <h3 className="font-serif text-xl text-slate">
                  {checkoutProgram.title}
                </h3>
              </div>
              <button
              onClick={() => !paying && setCheckout(null)}
              className="p-1 hover:bg-slate/5 rounded">
              
                <XIcon size={18} className="text-slate/50" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-baseline pb-4 border-b border-slate/10">
                <span className="text-sm text-slate">One-time payment</span>
                <span className="text-2xl font-serif text-slate">
                  ${checkoutProgram.price}
                </span>
              </div>
              <div className="space-y-2">
                {checkoutProgram.includes.map((inc) =>
              <div
                key={inc}
                className="flex items-center gap-2 text-xs text-slate/70">
                
                    <CheckCircle2Icon
                  size={12}
                  className="text-sage flex-shrink-0" />
                
                    <span>{inc}</span>
                  </div>
              )}
              </div>
              <div className="border border-slate/15 rounded-lg p-3 bg-slate/[0.02]">
                <p className="text-[11px] text-slate/55 mb-1">
                  Card information (demo)
                </p>
                <div className="flex justify-between text-sm text-slate/40 font-mono">
                  <span>•••• •••• •••• 4242</span>
                  <span>12/28 · •••</span>
                </div>
              </div>
              <button
              onClick={handleCheckout}
              disabled={paying}
              className="w-full bg-slate text-offwhite py-3 rounded-lg font-medium text-sm hover:bg-slate/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
              
                {paying ? 'Processing…' : `Pay $${checkoutProgram.price}`}
              </button>
              <p className="text-[10px] text-slate/45 text-center">
                This is a mock checkout. No payment will be processed.
              </p>
            </div>
          </motion.div>
        </div>
      }
    </div>);

}