import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { lessons, modules, programs } from '../data/lessons';
import {
  XIcon,
  PlayIcon,
  PauseIcon,
  ThumbsUpIcon,
  MinusIcon,
  ThumbsDownIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  CheckCircle2Icon,
  FileTextIcon,
  DownloadIcon,
  BookOpenIcon,
  VideoIcon,
  FileIcon,
  HeadphonesIcon } from
'lucide-react';
type Tab = 'overview' | 'notes' | 'resources';
export function Lesson() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, completeLesson } = useAuth();
  const lesson = lessons.find((l) => l.id === id);
  const [tab, setTab] = useState<Tab>('overview');
  const [practiceMode, setPracticeMode] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState<
    'positive' | 'neutral' | 'negative' | null>(
    null);
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    if (!isPlaying || !lesson) return;
    const interval = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        if (next >= lesson.duration * 60) {
          setIsPlaying(false);
          setShowFeedback(true);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, lesson]);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!lesson)
  return (
    <div className="max-w-3xl py-12">
        <p className="text-slate/60 mb-4">Lesson not found.</p>
        <Link to="/app/programs" className="text-sage hover:underline text-sm">
          Back to programs
        </Link>
      </div>);

  const module = modules.find((m) => m.id === lesson.moduleId);
  const program = programs.find((p) =>
  modules.find((m) => m.programId === p.id && m.id === lesson.moduleId)
  );
  const total = lesson.duration * 60;
  const progress = Math.min(100, elapsed / total * 100);
  const remaining = Math.max(0, total - elapsed);
  const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const submitFeedback = (f: 'positive' | 'neutral' | 'negative') => {
    setFeedback(f);
    completeLesson(lesson.id, lesson.title, f);
    setSubmitted(true);
  };
  const orderedLessons = modules.
  sort((a, b) => a.order - b.order).
  flatMap((m) =>
  lessons.
  filter((l) => l.moduleId === m.id).
  sort((a, b) => a.order - b.order)
  );
  const lessonIdx = orderedLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = orderedLessons[lessonIdx + 1];
  const prevLesson = lessonIdx > 0 ? orderedLessons[lessonIdx - 1] : null;
  const resourceIcon = (type: string) => {
    if (type === 'video') return VideoIcon;
    if (type === 'audio') return HeadphonesIcon;
    return FileIcon;
  };
  // Practice mode — full immersive
  if (practiceMode) {
    return (
      <div className="fixed inset-0 bg-slate text-offwhite z-[60] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-slate/95 backdrop-blur border-b border-offwhite/10">
          <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="text-xs uppercase tracking-widest text-offwhite/60 truncate">
              {module?.title}
            </div>
            <button
              onClick={() => {
                setPracticeMode(false);
                setIsPlaying(false);
              }}
              className="p-2 hover:bg-offwhite/10 rounded-full"
              aria-label="Exit practice">
              
              <XIcon size={20} />
            </button>
          </div>
          <div className="h-0.5 bg-offwhite/10">
            <motion.div
              className="h-full bg-sage"
              style={{
                width: `${progress}%`
              }} />
            
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
          <AnimatePresence mode="wait">
            {!showFeedback ?
            <motion.div
              key="practice"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              transition={{
                duration: 0.5
              }}>
              
                <h1 className="text-3xl md:text-4xl font-serif mb-4">
                  {lesson.title}
                </h1>
                <p className="text-offwhite/65 mb-10">{lesson.description}</p>

                <div className="bg-offwhite/5 border border-offwhite/10 rounded-2xl p-8 mb-10">
                  <div className="flex items-center justify-center mb-6">
                    <motion.button
                    onClick={() => setIsPlaying(!isPlaying)}
                    whileHover={{
                      scale: 1.05
                    }}
                    whileTap={{
                      scale: 0.95
                    }}
                    animate={
                    isPlaying ?
                    {
                      boxShadow: [
                      '0 0 0 0 rgba(139,168,136,0.4)',
                      '0 0 0 20px rgba(139,168,136,0)']

                    } :
                    {}
                    }
                    transition={
                    isPlaying ?
                    {
                      duration: 2,
                      repeat: Infinity
                    } :
                    {
                      duration: 0.2
                    }
                    }
                    className="w-20 h-20 rounded-full bg-sage hover:bg-sage-light flex items-center justify-center text-offwhite">
                    
                      {isPlaying ?
                    <PauseIcon size={28} /> :

                    <PlayIcon size={28} className="ml-1" />
                    }
                    </motion.button>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-offwhite/55 mb-1.5">
                    <span>{fmt(elapsed)}</span>
                    <span>−{fmt(remaining)}</span>
                  </div>
                  <div className="h-1 bg-offwhite/10 rounded-full overflow-hidden">
                    <div
                    className="h-full bg-sage"
                    style={{
                      width: `${progress}%`
                    }} />
                  
                  </div>
                </div>

                <ol className="space-y-4 mb-10">
                  {lesson.instructions.map((step, i) =>
                <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full border border-offwhite/20 flex items-center justify-center text-xs text-offwhite/55 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-offwhite/85 leading-relaxed">
                        {step}
                      </span>
                    </li>
                )}
                </ol>

                <button
                onClick={() => setShowFeedback(true)}
                className="w-full py-3 border border-offwhite/20 rounded-full text-offwhite/80 hover:bg-offwhite hover:text-slate transition-colors text-sm font-medium">
                
                  I'm done — mark complete
                </button>
              </motion.div> :

            <motion.div
              key="feedback"
              initial={{
                opacity: 0,
                y: 15
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="text-center pt-12">
              
                {!submitted ?
              <>
                    <h2 className="text-3xl font-serif mb-3">
                      How did that feel?
                    </h2>
                    <p className="text-offwhite/65 mb-10">
                      Your honest answer shapes what comes next.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
                      {[
                  {
                    key: 'positive',
                    icon: ThumbsUpIcon,
                    label: 'Helpful'
                  },
                  {
                    key: 'neutral',
                    icon: MinusIcon,
                    label: 'Neutral'
                  },
                  {
                    key: 'negative',
                    icon: ThumbsDownIcon,
                    label: 'Not for me'
                  }].
                  map((opt) =>
                  <button
                    key={opt.key}
                    onClick={() => submitFeedback(opt.key as any)}
                    className="flex-1 p-5 border border-offwhite/15 rounded-xl hover:border-sage hover:bg-sage/10 transition-colors flex flex-col items-center gap-2">
                    
                          <opt.icon size={24} className="text-sage-light" />
                          <span className="text-sm font-medium">
                            {opt.label}
                          </span>
                        </button>
                  )}
                    </div>
                  </> :

              <>
                    <div className="w-16 h-16 mx-auto rounded-full bg-sage/20 text-sage flex items-center justify-center mb-6">
                      <CheckCircle2Icon size={32} />
                    </div>
                    <h2 className="text-3xl font-serif mb-3">Great work.</h2>
                    <p className="text-offwhite/65 mb-10 max-w-md mx-auto">
                      Your body is learning.
                    </p>
                    <div className="flex gap-3 justify-center max-w-md mx-auto">
                      {nextLesson &&
                  <button
                    onClick={() => {
                      setPracticeMode(false);
                      setShowFeedback(false);
                      setSubmitted(false);
                      setElapsed(0);
                      navigate(`/app/lesson/${nextLesson.id}`);
                    }}
                    className="flex-1 px-5 py-2.5 bg-sage hover:bg-sage-light rounded-full font-medium text-sm flex items-center justify-center gap-2">
                    
                          Next lesson <ArrowRightIcon size={14} />
                        </button>
                  }
                      <button
                    onClick={() => setPracticeMode(false)}
                    className="flex-1 px-5 py-2.5 border border-offwhite/20 rounded-full font-medium text-sm hover:bg-offwhite hover:text-slate">
                    
                        Back to lesson
                      </button>
                    </div>
                  </>
              }
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>);

  }
  // Lesson detail page
  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() =>
          navigate(program ? `/app/programs/${program.id}` : '/app/programs')
          }
          className="inline-flex items-center gap-1.5 text-xs text-slate/55 hover:text-slate transition-colors">
          
          <ArrowLeftIcon size={12} /> {module?.title || 'Back'}
        </button>
        <div className="flex items-center gap-2 text-xs text-slate/55">
          {prevLesson &&
          <Link
            to={`/app/lesson/${prevLesson.id}`}
            className="px-3 py-1.5 rounded-lg border border-slate/15 hover:bg-slate/5 transition-colors">
            
              Previous
            </Link>
          }
          {nextLesson &&
          <Link
            to={`/app/lesson/${nextLesson.id}`}
            className="px-3 py-1.5 rounded-lg border border-slate/15 hover:bg-slate/5 transition-colors">
            
              Next
            </Link>
          }
        </div>
      </div>

      {/* Hero */}
      <div className="bg-white border border-slate/10 rounded-xl overflow-hidden mb-6">
        <div className="relative aspect-video bg-slate group">
          <img
            src={`https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1200`}
            alt={lesson.title}
            className="w-full h-full object-cover opacity-60" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setPracticeMode(true)}
              className="w-20 h-20 rounded-full bg-sage hover:bg-sage-light text-offwhite flex items-center justify-center transition-all hover:scale-105 shadow-xl">
              
              <PlayIcon size={28} className="ml-1" />
            </button>
          </div>
          <div className="absolute bottom-4 left-4 text-offwhite text-xs bg-slate/60 backdrop-blur px-2 py-1 rounded">
            {lesson.duration} min
          </div>
        </div>
        <div className="p-6">
          <h1 className="text-2xl md:text-3xl font-serif text-slate mb-2">
            {lesson.title}
          </h1>
          <p className="text-sm text-slate/65">{lesson.description}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate/10 mb-5">
        <div className="flex gap-1">
          {[
          {
            key: 'overview',
            label: 'Overview',
            icon: BookOpenIcon
          },
          {
            key: 'notes',
            label: 'Notes',
            icon: FileTextIcon
          },
          {
            key: 'resources',
            label: 'Resources',
            icon: DownloadIcon
          }].
          map((t) =>
          <button
            key={t.key}
            onClick={() => setTab(t.key as Tab)}
            className={`relative px-4 py-3 text-sm flex items-center gap-2 transition-colors ${tab === t.key ? 'text-slate' : 'text-slate/55 hover:text-slate/80'}`}>
            
              <t.icon size={14} />
              {t.label}
              {tab === t.key &&
            <motion.div
              layoutId="lesson-tab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-sage" />

            }
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{
            opacity: 0,
            y: 6
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.25
          }}>
          
          {tab === 'overview' &&
          <div className="bg-white border border-slate/10 rounded-xl p-6">
              <h3 className="font-medium text-slate text-sm mb-4">
                Guided instructions
              </h3>
              <ol className="space-y-3">
                {lesson.instructions.map((step, i) =>
              <li key={i} className="flex gap-3 text-sm text-slate/75">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sage/10 text-sage flex items-center justify-center text-xs font-medium">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{step}</span>
                  </li>
              )}
              </ol>
              <button
              onClick={() => setPracticeMode(true)}
              className="mt-6 inline-flex items-center gap-2 bg-slate text-offwhite px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
              
                <PlayIcon size={12} /> Start guided practice
              </button>
            </div>
          }

          {tab === 'notes' &&
          <div className="bg-white border border-slate/10 rounded-xl p-6">
              <h3 className="font-medium text-slate text-sm mb-4">
                Lesson notes
              </h3>
              <div className="prose prose-sm max-w-none text-slate/75 whitespace-pre-wrap leading-relaxed">
                {lesson.notes}
              </div>
            </div>
          }

          {tab === 'resources' &&
          <div className="bg-white border border-slate/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-slate text-sm">Downloads</h3>
                <button className="text-xs text-sage hover:text-sage-light">
                  Download all
                </button>
              </div>
              <div className="divide-y divide-slate/5">
                {lesson.resources.map((r, i) => {
                const Icon = resourceIcon(r.type);
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3">
                    
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-sage/10 text-sage flex items-center justify-center flex-shrink-0">
                          <Icon size={15} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm text-slate font-medium truncate">
                            {r.label}
                          </div>
                          <div className="text-[11px] text-slate/50 uppercase tracking-wider">
                            {r.type}
                            {r.size ? ` · ${r.size}` : ''}
                          </div>
                        </div>
                      </div>
                      <button className="inline-flex items-center gap-1.5 text-xs text-slate/65 hover:text-slate px-3 py-1.5 rounded-lg border border-slate/15 hover:border-slate/30 transition-colors">
                        <DownloadIcon size={12} /> Download
                      </button>
                    </div>);

              })}
              </div>
            </div>
          }
        </motion.div>
      </AnimatePresence>
    </div>);

}